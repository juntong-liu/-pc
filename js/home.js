$(function () {
  var $menuItems = $(".product-menu__item");
  var $title = $("#productPanelTitle");
  var $line1 = $("#productPanelLine1");
  var $line2 = $("#productPanelLine2");
  var $line3 = $("#productPanelLine3");
  var $image = $("#productPanelImage");

  function switchProductTab($item) {
    $menuItems.removeClass("is-active");
    $item.addClass("is-active");

    $title.text($item.attr("data-title") || "");
    $line1.text($item.attr("data-line1") || "");
    $line2.text($item.attr("data-line2") || "");
    $line3.text($item.attr("data-line3") || "");

    var imageUrl = $item.attr("data-image");
    if (imageUrl) {
      $image.attr("src", imageUrl);
    }
  }

  $menuItems.on("click", function (e) {
    e.preventDefault();
    switchProductTab($(this));
  });

  if ($menuItems.length) {
    switchProductTab($menuItems.filter(".is-active").first().length ? $menuItems.filter(".is-active").first() : $menuItems.first());
  }

  if (typeof WOW === "function") {
    new WOW({
      boxClass: "wow",
      animateClass: "animated",
      offset: 0,
      mobile: true,
      live: true
    }).init();
  }
});
