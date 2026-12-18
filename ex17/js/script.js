"use strict";

var MIN_NAME_LENGTH = 2;
var MIN_PASSWORD_LENGTH = 6;
var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

var formEl = document.getElementById("signup-form");
var statusEl = document.getElementById("form-status");

function checkFullName(value) {
    var text = value.trim();
    if (text === "") {
        return "Họ và tên không được để trống";
    }
    if (text.length < MIN_NAME_LENGTH) {
        return "Họ và tên phải có ít nhất " + MIN_NAME_LENGTH + " ký tự";
    }
    return "";
}

function checkEmail(value) {
    var text = value.trim();
    if (text === "") {
        return "Email không được để trống";
    }
    if (text.indexOf("@") === -1) {
        return "Email không hợp lệ (thiếu ký tự @)";
    }
    if (text.indexOf("@") !== text.lastIndexOf("@")) {
        return "Email không hợp lệ (nhiều hơn một ký tự @)";
    }

    var domain = text.slice(text.indexOf("@") + 1);
    if (domain === "") {
        return "Email không hợp lệ (thiếu tên miền)";
    }
    if (domain.indexOf(".") === -1) {
        return "Email không hợp lệ (tên miền thiếu dấu chấm)";
    }
    if (!EMAIL_PATTERN.test(text)) {
        return "Email không hợp lệ (định dạng đúng là ten@miền.tld)";
    }
    return "";
}

function checkPassword(value) {
    if (value === "") {
        return "Mật khẩu không được để trống";
    }
    if (value.length < MIN_PASSWORD_LENGTH) {
        return "Mật khẩu phải có ít nhất " + MIN_PASSWORD_LENGTH + " ký tự";
    }
    return "";
}

var fields = [
    {
        input: document.getElementById("full-name"),
        message: document.getElementById("full-name-msg"),
        dirty: false,
        check: checkFullName
    },
    {
        input: document.getElementById("email"),
        message: document.getElementById("email-msg"),
        dirty: false,
        check: checkEmail
    },
    {
        input: document.getElementById("password"),
        message: document.getElementById("password-msg"),
        dirty: false,
        check: checkPassword
    },
    {
        input: document.getElementById("confirm-password"),
        message: document.getElementById("confirm-password-msg"),
        dirty: false,
        check: function (value) {
            if (value === "") {
                return "Vui lòng nhập lại mật khẩu";
            }
            if (value !== fields[2].input.value) {
                return "Mật khẩu nhập lại không khớp";
            }
            return "";
        }
    }
];

function paint(field, error) {
    var isValid = error === "";

    field.input.classList.toggle("is-ok", isValid);
    field.input.classList.toggle("is-error", !isValid);
    field.input.setAttribute("aria-invalid", isValid ? "false" : "true");

    field.message.classList.toggle("is-ok", isValid);
    field.message.classList.toggle("is-error", !isValid);
    field.message.textContent = isValid ? "✓ Hợp lệ" : "✗ " + error;
}

function clearField(field) {
    field.input.classList.remove("is-ok", "is-error");
    field.message.classList.remove("is-ok", "is-error");
    field.input.removeAttribute("aria-invalid");
    field.message.textContent = "";
}

function validateField(field, force) {
    if (!field.dirty && !force) {
        clearField(field);
        return true;
    }

    var error = field.check(field.input.value);
    paint(field, error);
    return error === "";
}

function validateAll(force) {
    var firstInvalid = null;
    var invalidCount = 0;

    for (var index = 0; index < fields.length; index += 1) {
        if (!validateField(fields[index], force)) {
            invalidCount += 1;
            if (!firstInvalid) {
                firstInvalid = fields[index].input;
            }
        }
    }

    return { invalidCount: invalidCount, firstInvalid: firstInvalid };
}

function showStatus(kind, text) {
    statusEl.classList.remove("is-ok", "is-error");
    statusEl.classList.add(kind);
    statusEl.hidden = false;
    statusEl.textContent = text;
}

for (var i = 0; i < fields.length; i += 1) {
    (function (field) {
        field.input.addEventListener("input", function () {
            field.dirty = true;
            validateField(field, false);

            if (field.input.id === "password" && fields[3].dirty) {
                validateField(fields[3], false);
            }

            if (statusEl.classList.contains("is-error")) {
                statusEl.hidden = true;
            }
        });
    })(fields[i]);
}

formEl.addEventListener("submit", function (event) {
    event.preventDefault();

    for (var index = 0; index < fields.length; index += 1) {
        fields[index].dirty = true;
    }

    var result = validateAll(true);
    if (result.invalidCount > 0) {
        showStatus("is-error", "Còn " + result.invalidCount + " trường chưa hợp lệ — vui lòng kiểm tra lại.");
        result.firstInvalid.focus();
        return;
    }

    showStatus("is-ok", "Đăng ký thành công! Hồ sơ của " + fields[0].input.value.trim() +
        " với email " + fields[1].input.value.trim() + " đã được chấp nhận.");

    formEl.reset();
    for (var reset = 0; reset < fields.length; reset += 1) {
        fields[reset].dirty = false;
        clearField(fields[reset]);
    }
});
