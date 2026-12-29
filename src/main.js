restoreSession();
applyPlayer(data.player);
if (storedSnapshot && !readOnlyReason)
    indexSession(storedSnapshot);
