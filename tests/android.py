"""End-to-end offline smoke test on a new disposable emulator only."""
import re
import subprocess
import time
import xml.etree.ElementTree as ET
from pathlib import Path

pkg="org.wondertrail.learn.arcade"
def adb(*args):
    return subprocess.check_output(["adb",*args],timeout=20)

def shell(*args):
    return adb("shell",*map(str,args)).decode("utf-8","replace").strip()

def launch():
    shell("am","start","-W",pkg+"/.WonderActivity")
    time.sleep(3)

def nodes():
    shell("uiautomator","dump","/sdcard/qa.xml")
    root=ET.fromstring(adb("exec-out","cat","/sdcard/qa.xml"))
    return list(root.iter("node"))

def find(text,click=False):
    for attempt in range(3):
        items=nodes()
        for n in items:
            label=n.get("text","")+" "+n.get("content-desc","")
            if text=="INPUT":
                if n.get("class")!="android.widget.EditText":continue
            elif text.lower() not in label.lower():continue
            x1,y1,x2,y2=map(int,re.findall(r"\d+",n.get("bounds")))
            if x1==x2 or y1==y2:continue
            if click:
                shell("input","tap",(x1+x2)//2,(y1+y2)//2)
                time.sleep(.55)
            return
        if attempt==0:time.sleep(1)
        elif attempt==1:shell("input","swipe",520,1650,520,650,400)
    print([(n.get("text"),n.get("content-desc"),n.get("bounds")) for n in items if n.get("text") or n.get("content-desc")][:55])
    raise AssertionError("Missing "+text)

try:
    assert shell("settings","get","global","airplane_mode_on")=="1"
    launch()
    find("How old are you")
    find("INPUT",True)
    shell("input","text","7")
    shell("input","keyevent","66")
    time.sleep(1)
    find("INPUT",True)
    shell("input","text","Maple")
    shell("input","keyevent","66")
    time.sleep(1)
    find("Maple")
    find("mini games",True)
    find("Number rally",True)
    find("Count the stars")
    Path("build/race.png").write_bytes(adb("exec-out","screencap","-p"))
    shell("am","force-stop",pkg)
    launch()
    find("Maple")
    find("mini games",True)
    find("Number rally")
    find("Learning database ready")
    print("Android offline restart, saved profile, arcade launch and on-device database status passed")
finally:
    Path("build/device.png").write_bytes(adb("exec-out","screencap","-p"))
