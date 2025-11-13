$(document).ready(function () {
  // 1️⃣ Hide & Show Password
  $("#togglePassword").click(function () {
    let input = $("#password");
    let type = input.attr("type");

    if (type === "password") {
      input.attr("type", "text");
      $(this).text("Sembunyikan");
    } else {
      input.attr("type", "password");
      $(this).text("Tampilkan");
    }
  });

  // 2️⃣ Manipulasi DOM dengan jQuery
  $("#ubahWarna").click(function () {
    $(".box").css("background-color", "lightgreen").text("Warna berubah!");
  });

  $("#sembunyikan").click(function () {
    $(".box").fadeOut(500);
  });

  $("#tampilkan").click(function () {
    $(".box").fadeIn(500);
  });

  // 3️⃣ AJAX sederhana ambil data dummy (JSON Placeholder)
  $("#loadData").click(function () {
    $.ajax({
      url: "https://jsonplaceholder.typicode.com/users",
      type: "GET",
      success: function (data) {
        $("#dataList").empty();
        $.each(data, function (i, user) {
          $("#dataList").append(`<li>${user.name} - ${user.email}</li>`);
        });
      },
      error: function () {
        alert("Gagal mengambil data!");
      },
    });
  });
});
