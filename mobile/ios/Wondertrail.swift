import SwiftUI
import WebKit

@main
struct WondertrailApp: App {
    var body: some Scene {
        WindowGroup { FamilyGame().background(Color.white) }
    }
}

struct FamilyGame: UIViewRepresentable {
    static let entry = Bundle.main.url(forResource: "Wondertrail", withExtension: "html")!
    final class Bridge: NSObject, WKNavigationDelegate, WKScriptMessageHandler, WKUIDelegate {
        weak var host: WKWebView?
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            decisionHandler(action.targetFrame?.isMainFrame == true && action.request.url == FamilyGame.entry ? .allow : .cancel)
        }
        func userContentController(_ userContentController: WKUserContentController,
                                   didReceive message: WKScriptMessage) {
            guard let view = host, message.frameInfo.isMainFrame, view.url == FamilyGame.entry,
                  message.name == "profileBackup", let json = message.body as? String,
                  json.utf8.count <= 8_500_000, json.hasPrefix("{\"format\":\"Wondertrail-profile\""),
                  let presenter = view.window?.rootViewController, presenter.presentedViewController == nil else { return }
            let dest = FileManager.default.temporaryDirectory.appendingPathComponent("Wondertrail-\(UUID().uuidString).json")
            do {
                try Data(json.utf8).write(to: dest, options: [.atomic, .completeFileProtection])
                let share = UIActivityViewController(activityItems: [dest], applicationActivities: nil)
                share.popoverPresentationController?.sourceView = view
                share.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
                share.completionWithItemsHandler = { _, _, _, _ in try? FileManager.default.removeItem(at: dest) }
                presenter.present(share, animated: true)
            } catch {
                let alert = UIAlertController(title: "Could not save backup", message: "Check your available storage and try again.", preferredStyle: .alert)
                alert.addAction(UIAlertAction(title: "OK", style: .default))
                presenter.present(alert, animated: true)
            }
        }
    }
    func makeCoordinator() -> Bridge { Bridge() }
    func makeUIView(context: Context) -> WKWebView {
        let settings = WKWebViewConfiguration()
        settings.websiteDataStore = .default()
        settings.preferences.javaScriptCanOpenWindowsAutomatically = false
        settings.userContentController.add(context.coordinator, name: "profileBackup")
        let view = WKWebView(frame: .zero, configuration: settings)
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        context.coordinator.host = view
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.loadFileURL(Self.entry, allowingReadAccessTo: Self.entry)
        return view
    }
    func updateUIView(_ view: WKWebView, context: Context) {}
    static func dismantleUIView(_ view: WKWebView, coordinator: Bridge) {
        view.configuration.userContentController.removeScriptMessageHandler(forName: "profileBackup")
        view.stopLoading()
    }
}
