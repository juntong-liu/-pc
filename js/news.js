$(function () {
  var $casesTabs = $(".cases-tabs");
  if ($casesTabs.length) {
    var $caseItems = $casesTabs.find(".cases-tabs__item");
    var $caseCards = $(".cases-grid .cases-card");

    function renderCases(type) {
      var currentType = type || "all";
      $caseItems.removeClass("is-active");
      $caseItems.filter('[data-case-type="' + currentType + '"]').addClass("is-active");

      $caseCards.each(function () {
        var $card = $(this);
        var cardType = $card.attr("data-case-type");
        var shouldShow = currentType === "all" || cardType === currentType;
        $card.toggle(shouldShow);
      });
    }

    $casesTabs.on("click", ".cases-tabs__item", function (e) {
      e.preventDefault();
      renderCases($(this).attr("data-case-type"));
    });

    renderCases($caseItems.filter(".is-active").attr("data-case-type") || "all");
  }

  var $pagination = $(".news-pagination");
  if (!$pagination.length) return;

  var total = parseInt($pagination.attr("data-total"), 10) || 1;
  var current = parseInt($pagination.find(".news-pagination__num.is-active").attr("data-page"), 10) || 1;
  var windowSize = $pagination.find(".news-pagination__num").length || 5;

  function clamp(page) {
    if (page < 1) return 1;
    if (page > total) return total;
    return page;
  }

  function getStart(page) {
    var half = Math.floor(windowSize / 2);
    var start = page - half;
    var maxStart = Math.max(1, total - windowSize + 1);
    if (start < 1) start = 1;
    if (start > maxStart) start = maxStart;
    return start;
  }

  function render(page) {
    current = clamp(page);
    var start = getStart(current);

    $pagination.find(".news-pagination__num").each(function (index) {
      var value = start + index;
      var $item = $(this);
      if (value <= total) {
        $item.attr("data-page", value).text(value).show();
      } else {
        $item.hide();
      }
      $item.toggleClass("is-active", value === current);
    });
  }

  $pagination.on("click", ".news-pagination__num", function (e) {
    e.preventDefault();
    render(parseInt($(this).attr("data-page"), 10) || 1);
  });

  $pagination.on("click", ".js-page-first", function (e) {
    e.preventDefault();
    render(1);
  });

  $pagination.on("click", ".js-page-last", function (e) {
    e.preventDefault();
    render(total);
  });

  $pagination.on("click", ".js-page-prev", function (e) {
    e.preventDefault();
    render(current - 1);
  });

  $pagination.on("click", ".js-page-next", function (e) {
    e.preventDefault();
    render(current + 1);
  });

  render(current);
});
