const markAllButton = document.querySelector("#mark-all");
const unreadCount = document.querySelector("#unread-count");

// oxunmamış bildirişləri sayıb yuxarıdakı rəqəmi yeniləyir
function updateCount() {
  const unreadItems = document.querySelectorAll(".item.unread");
  unreadCount.textContent = unreadItems.length;
}

markAllButton.addEventListener("click", function () {
  const unreadItems = document.querySelectorAll(".item.unread");

  // "unread" class-ı silinəndə fon və qırmızı nöqtə CSS ilə yox olur
  unreadItems.forEach(function (item) {
    item.classList.remove("unread");
  });

  updateCount();
});

updateCount();
