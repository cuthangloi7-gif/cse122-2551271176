(function () {
    "use strict";

    var formEl = document.getElementById("frmClb");
    var resultEl = document.getElementById("ketQua");

    if (!formEl || !resultEl) {
        return;
    }

    function field(id) {
        return document.getElementById(id);
    }

    function selectedSkill() {
        var picked = formEl.querySelector('input[name="kn"]:checked');
        return picked ? picked.value : "Chưa chọn";
    }

    function buildMessage() {
        var fullName = field("hoTen").value.trim();
        var studentId = field("maSv").value.trim();
        var className = field("lop").value;
        return "Đăng ký thành công: " + fullName + " (" + studentId + " - " + className + ") | Kỹ năng: " + selectedSkill();
    }

    function hideResult() {
        resultEl.classList.add("d-none");
        resultEl.textContent = "";
    }

    function showResult(message) {
        resultEl.textContent = message;
        resultEl.classList.remove("d-none");
    }

    formEl.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!formEl.checkValidity()) {
            hideResult();
            formEl.reportValidity();
            return;
        }

        showResult(buildMessage());
    });

    formEl.addEventListener("reset", hideResult);
})();
