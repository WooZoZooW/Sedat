(function () {
  try {
    var param = new URLSearchParams(window.location.search).get('season');
    var valid = { neutral: true, autumn: true, winter: true };
    var season;
    if (valid[param]) {
      season = param;
    } else {
      var month = new Date().getMonth();
      if (month >= 8 && month <= 10) season = 'autumn';
      else if (month === 11 || month <= 1) season = 'winter';
      else season = 'neutral';
    }
    document.documentElement.setAttribute('data-season', season);
  } catch (e) {}
})();
