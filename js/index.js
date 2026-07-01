$(".header_back .left").click(function () {
  history.go(-1)
})

$(function () {
  var $citySelect = $(".topbar-city-select");
  var $cityTrigger = $(".topbar-city-trigger");
  var $cityText = $(".topbar-city-trigger .topbar-city-text");
  var $cityOptions = $(".topbar-city-option");

  $cityTrigger.on("click", function (e) {
    e.stopPropagation();
    var isOpen = $citySelect.hasClass("is-open");
    $citySelect.toggleClass("is-open", !isOpen);
    $cityTrigger.attr("aria-expanded", !isOpen ? "true" : "false");
  });

  $cityOptions.on("click", function () {
    $cityText.text($(this).text());
    $citySelect.removeClass("is-open");
    $cityTrigger.attr("aria-expanded", "false");
  });

  $(document).on("click", function () {
    $citySelect.removeClass("is-open");
    $cityTrigger.attr("aria-expanded", "false");
  });
});

$(function () {
  var $searchBar = $(".hero-search-bar");
  if (!$searchBar.length) {
    return;
  }

  $searchBar.attr("role", "search");

  $searchBar.each(function () {
    var $bar = $(this);
    if ($bar.find(".hero-search-input").length) {
      return;
    }

    var placeholder = $.trim($bar.find(".hero-search-placeholder").text()) || "请输入关键词";
    $bar.prepend('<input class="hero-search-input" style="font-size:16px" type="text" placeholder="' + placeholder + '" />');
    $bar.find(".hero-search-placeholder").remove();
  });

  $searchBar.on("click", ".hero-search-button", function () {
    var $bar = $(this).closest(".hero-search-bar");
    var keyword = $.trim($bar.find(".hero-search-input").val() || "");
    var target = "./search.html" + (keyword ? ("?keyword=" + encodeURIComponent(keyword)) : "");
    window.location.href = target;
  });

  $searchBar.on("keydown", ".hero-search-input", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      $(this).closest(".hero-search-bar").find(".hero-search-button").trigger("click");
    }
  });
});

$(function () {
  var $searchPage = $(".page-search");
  if (!$searchPage.length) {
    return;
  }

  var params = new URLSearchParams(window.location.search);
  var keyword = $.trim(params.get("keyword") || "");
  var $input = $searchPage.find(".search-input");
  var $submit = $searchPage.find(".search-submit");
  var $results = $searchPage.find("[data-empty-container]");

  if (keyword) {
    $input.val(keyword);
  }

  function goSearch() {
    var currentKeyword = $.trim($input.val() || "");
    var target = "./search.html" + (currentKeyword ? ("?keyword=" + encodeURIComponent(currentKeyword)) : "");
    window.location.href = target;
  }

  function renderEmptyState($container) {
    if (!$container.length) {
      return;
    }

    $container
      .addClass("is-empty")
      .html(
        '<div class="site-empty-state">' +
          '<img src="./images/index/datano.png" alt="暂无数据" />' +
          '<p>暂无数据</p>' +
        "</div>"
      );
  }

  if ($results.length && !$results.children().length) {
    renderEmptyState($results);
  }

  if ($results.length && keyword && keyword !== "全部" && keyword !== "all" && keyword !== "ALL") {
    var hasMatch = false;

    $results.find(".search-result-item").each(function () {
      var $item = $(this);
      var matched = $.trim($item.text()).indexOf(keyword) > -1;
      $item.toggle(matched);
      if (matched) {
        hasMatch = true;
      }
    });

    if (!hasMatch) {
      renderEmptyState($results);
    }
  }

  $submit.on("click", function () {
    goSearch();
  });

  $input.on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      goSearch();
    }
  });
});

$(function () {
  if ($(".page-index, .page-contact").length) {
    return;
  }

  function renderEmptyState($container) {
    if (!$container.length || $container.find(".site-empty-state").length) {
      return;
    }

    $container
      .addClass("is-empty")
      .html(
        '<div class="site-empty-state">' +
          '<img src="./images/index/datano.png" alt="暂无数据" />' +
          '<p>暂无数据</p>' +
        "</div>"
      );
  }

  function syncListEmptyState(containerSelector, itemSelector) {
    var $container = $(containerSelector);
    if (!$container.length) {
      return;
    }

    var hasItems = $container.children(itemSelector).length > 0;

    if (!hasItems) {
      renderEmptyState($container);
      $container.siblings(".supply-pagination").hide();
    }
  }

  syncListEmptyState(".page-members .showcase-grid", ".showcase-card");
  syncListEmptyState(".page-showcase .showcase-grid", ".showcase-card");
  syncListEmptyState(".page-supply .supply-list", ".supply-item");
  syncListEmptyState(".page-rules .supply-list", ".supply-item");
});

$(function () {
  $(".contact-qrcode-image, .footer-social-qrcode-image").attr("src", "./images/ewm.png");
});

$(function () {
  var $socialGroups = $(".site-page .site-footer-socials");
  if (!$socialGroups.length) {
    return;
  }

  $socialGroups.each(function () {
    var $group = $(this);

    if ($group.closest(".page-index").length) {
      return;
    }

    if ($group.find(".site-footer-social-item").length) {
      return;
    }

    $group.children("img").each(function () {
      var $icon = $(this);
      var $item = $('<div class="site-footer-social-item"></div>');
      var $qrcode = $('<div class="site-footer-social-qrcode"><img class="site-footer-social-qrcode-image" src="./images/ewm.png" alt="qrcode" /></div>');

      $icon.addClass("site-footer-social-icon");
      $icon.wrap($item);
      $icon.before($qrcode);
    });
  });
});

$(function () {
  var $footerCopies = $(".site-page .site-footer-copy");
  if (!$footerCopies.length) {
    return;
  }

  $footerCopies.each(function () {
    var $copy = $(this);
    var html = $.trim($copy.html() || "");
    var match = html.match(/^(.*?)(备案号：?.*|皖ICP备.*)$/);
    var leftText;
    var rightText;

    if ($copy.children().length > 0) {
      return;
    }

    if (!match) {
      return;
    }

    leftText = $.trim(match[1] || "");
    rightText = $.trim(match[2] || "");

    if (!leftText || !rightText) {
      return;
    }

    $copy.html(
      '<span class="site-footer-copy-item">' + leftText + '</span>' +
      '<a class="site-footer-copy-item site-footer-copy-link" href="">' + rightText + "</a>"
    );
  });
});

$(function () {
  var $swiperEl = $(".banner-swiper");
  if (!$swiperEl.length || typeof Swiper === "undefined") {
    return;
  }

  var $slides = $swiperEl.find(".banner-slide");
  var $title = $(".banner-carousel-title");
  var $current = $(".banner-carousel-current");
  var $total = $(".banner-carousel-total");
  $total.text("/" + $slides.length);

  function syncBanner(index) {
    var realIndex = index || 0;
    var $activeSlide = $slides.eq(realIndex);
    $title.text($.trim($activeSlide.attr("data-title") || ""));
    $title.attr("href", $.trim($activeSlide.attr("data-link") || "./news-detail.html"));
    $current.text(realIndex + 1);
  }

  new Swiper(".banner-swiper", {
    loop: true,
    speed: 600,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false
    },
    on: {
      init: function () {
        syncBanner(this.realIndex);
      },
      slideChange: function () {
        syncBanner(this.realIndex);
      }
    }
  });
});

$(function () {
  var $tabList = $(".section-tab-bar");
  if (!$tabList.length) {
    return;
  }

  function syncDefaultTab(groupName) {
    var $groupTabs = $tabList.find('.section-tab-button[data-tab-group="' + groupName + '"]');
    if (!$groupTabs.length) {
      return;
    }

    if (!$groupTabs.filter(".is-active").length) {
      $groupTabs.removeClass("is-active").eq(0).addClass("is-active");
      return;
    }

    $groupTabs.not(":first").filter(".is-active").removeClass("is-active");
    $groupTabs.eq(0).addClass("is-active");
  }

  syncDefaultTab("left");
  syncDefaultTab("right");

  $tabList.on("click", ".section-tab-button", function () {
    var $current = $(this);
    var groupName = $current.attr("data-tab-group");

    if (!groupName) {
      return;
    }

    $tabList.find('.section-tab-button[data-tab-group="' + groupName + '"]').removeClass("is-active");
    $current.addClass("is-active");
  });
});

$(function () {
  if ($(".page-index .notice-swiper").length) {
    return;
  }

  var $noticeButtons = $(".notice-switch-button");
  if (!$noticeButtons.length) {
    return;
  }

  function syncNoticeButtonState($button) {
    var enabled = String($button.attr("data-enabled")) === "true";
    $button.toggleClass("is-disabled", !enabled);
    $button.toggleClass("is-enabled", enabled);
    $button.prop("disabled", false);
  }

  $noticeButtons.each(function () {
    syncNoticeButtonState($(this));
  });

  $noticeButtons.on("click", function () {
    var $current = $(this);
    var enabled = String($current.attr("data-enabled")) === "true";

    if (!enabled) {
      return false;
    }

    $noticeButtons.each(function () {
      var $button = $(this);
      var isCurrent = $button.is($current);
      var buttonEnabled = String($button.attr("data-enabled")) === "true";
      $button.toggleClass("is-enabled", buttonEnabled);
      $button.toggleClass("is-current", isCurrent && buttonEnabled);
    });

    window.alert("暂无数据");
    return false;
  });
});

$(function () {
  var $noticeTicker = $(".page-index .notice-ticker");
  if (!$noticeTicker.length || typeof Swiper === "undefined") {
    return;
  }

  var $noticeLink = $noticeTicker.find(".notice-ticker-text");
  var $noticeDate = $noticeTicker.find(".notice-ticker-date");
  var $prevButton = $noticeTicker.find('.notice-switch-button[data-notice-tab="prev"]');
  var $nextButton = $noticeTicker.find('.notice-switch-button[data-notice-tab="next"]');
  var notices = [];
  var noticeMap = {};

  function collectNotice(title, date, href) {
    var itemTitle = $.trim(title || "");
    var itemDate = $.trim(date || "");
    var itemHref = $.trim(href || "./news-detail.html");
    var key;

    if (!itemTitle) {
      return;
    }

    key = [itemTitle, itemDate, itemHref].join("|");
    if (noticeMap[key]) {
      return;
    }

    noticeMap[key] = true;
    notices.push({
      title: itemTitle,
      date: itemDate,
      href: itemHref
    });
  }

  function setButtonEnabled($button, enabled) {
    $button.attr("data-enabled", enabled ? "true" : "false");
    $button.toggleClass("is-disabled", !enabled);
    $button.toggleClass("is-enabled", enabled);
    $button.prop("disabled", false);
  }

  function syncButtonState(enabled) {
    $noticeTicker.find(".notice-switch-button").off("click");
    $noticeTicker.find(".notice-switch-button").each(function () {
      setButtonEnabled($(this), enabled);
    });
  }

  function syncEdgeButtonState(swiperInstance) {
    if (!swiperInstance || notices.length < 2) {
      syncButtonState(false);
      return;
    }

    setButtonEnabled($prevButton, !swiperInstance.isBeginning);
    setButtonEnabled($nextButton, !swiperInstance.isEnd);
  }

  collectNotice($noticeLink.text(), $noticeDate.text(), $noticeLink.attr("href"));

  $(".banner-slide").each(function () {
    var $item = $(this);
    collectNotice($item.attr("data-title"), $noticeDate.text(), $item.attr("data-link"));
  });

  $(".feature-card-title").each(function (index) {
    var $title = $(this);
    var $date = $(".feature-card-date").eq(index);
    collectNotice($title.text(), $date.text(), "./news-detail.html");
  });

  $(".news-list-item").each(function () {
    var $item = $(this);
    collectNotice(
      $item.find(".news-list-text").text(),
      $item.find(".news-list-date").text(),
      $item.attr("href")
    );
  });

  if (!notices.length) {
    return;
  }

  if (notices.length < 2) {
    syncButtonState(false);
    return;
  }

  var $swiper = $('<div class="swiper notice-swiper" aria-label="通知轮播"></div>');
  var $wrapper = $('<div class="swiper-wrapper"></div>');

  $.each(notices, function (_, notice) {
    var $slide = $('<div class="swiper-slide"></div>');
    var $slideLink = $('<a class="notice-ticker-text"></a>');
    var $slideDate = $('<span class="notice-ticker-date"></span>');

    $slide.css({
      display: "flex",
      alignItems: "center",
      width: "100%"
    });

    $slideLink.attr("href", notice.href || "./news-detail.html");
    $slideLink.attr("title", notice.title);
    $slideLink.text(notice.title);
    $slideDate.text(notice.date || "");

    $slide.append($slideLink, $slideDate);
    $wrapper.append($slide);
  });

  $swiper.css({
    flex: "1",
    minWidth: "0",
    overflow: "hidden"
  });

  $swiper.append($wrapper);
  $noticeLink.remove();
  $noticeDate.remove();
  $prevButton.before($swiper);

  syncButtonState(true);

  var noticeSwiper = new Swiper($swiper[0], {
    loop: false,
    speed: 500,
    allowTouchMove: false,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    navigation: {
      prevEl: $prevButton[0],
      nextEl: $nextButton[0]
    },
    on: {
      init: function () {
        syncEdgeButtonState(this);
      },
      slideChange: function () {
        syncEdgeButtonState(this);
      },
      reachBeginning: function () {
        syncEdgeButtonState(this);
      },
      reachEnd: function () {
        syncEdgeButtonState(this);
      },
      fromEdge: function () {
        syncEdgeButtonState(this);
      }
    }
  });

  syncEdgeButtonState(noticeSwiper);
});

let dataarr = []
let is = true
$(".tf .wz li").click(function () {

  let i = $(this).index()
  is = $('.tf .wz li').eq(i).hasClass('on');
  if (!is) {

    $(this).addClass("on")
    dataarr.push($(this).attr('id'))
    console.log(dataarr)
    return false

  } else {
    $(this).removeClass("on")
    dataarr.splice(i, 1)
    console.log(dataarr)
    return false
  }
})

$(".tf .sz li").click(function () {
  $(this).addClass("on").siblings().removeClass('on');
  let data = $(this).text();
  console.log(data)
})

var wow = new WOW({
  boxClass: "wow",
  animateClass: "animated",
  offset: 0,
  mobile: true,
  live: true
});
wow.init();
