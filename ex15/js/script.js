"use strict";

var MAX_EXPRESSION_LENGTH = 64;

var BINARY_OPERATORS = {
    "+": {
        precedence: 1,
        apply: function (left, right) { return left + right; }
    },
    "-": {
        precedence: 1,
        apply: function (left, right) { return left - right; }
    },
    "*": {
        precedence: 2,
        apply: function (left, right) { return left * right; }
    },
    "/": {
        precedence: 2,
        apply: function (left, right) {
            if (right === 0) {
                throw new Error("Không thể chia cho 0");
            }
            return left / right;
        }
    },
    "%": {
        precedence: 2,
        apply: function (left, right) {
            if (right === 0) {
                throw new Error("Không thể chia lấy dư cho 0");
            }
            return left % right;
        }
    }
};

var UNARY_OPERATOR = { precedence: 3, rightAssociative: true };

var DISPLAY_TO_MATH = { "×": "*", "÷": "/", "−": "-" };
var MATH_TO_DISPLAY = { "*": "×", "/": "÷", "-": "−" };

function normalize(raw) {
    return raw.replace(/[×÷−]/g, function (char) { return DISPLAY_TO_MATH[char]; });
}

function isDigit(char) {
    return char >= "0" && char <= "9";
}

function tokenize(input) {
    var tokens = [];
    var expectOperand = true;
    var index = 0;

    while (index < input.length) {
        var char = input.charAt(index);

        if (char === " " || char === "\t") {
            index += 1;
            continue;
        }

        if (isDigit(char) || char === ".") {
            if (!expectOperand) {
                throw new Error("Thiếu phép tính giữa hai số");
            }

            var literal = "";
            while (index < input.length && (isDigit(input.charAt(index)) || input.charAt(index) === ".")) {
                literal += input.charAt(index);
                index += 1;
            }
            if (literal.indexOf(".") !== literal.lastIndexOf(".")) {
                throw new Error("Số có nhiều dấu thập phân");
            }

            var value = parseFloat(literal);
            if (isNaN(value)) {
                throw new Error("Số không hợp lệ");
            }
            tokens.push({ type: "number", value: value });
            expectOperand = false;
            continue;
        }

        if (char === "(") {
            if (!expectOperand) {
                tokens.push({ type: "operator", value: "*" });
            }
            tokens.push({ type: "left-paren" });
            expectOperand = true;
            index += 1;
            continue;
        }

        if (char === ")") {
            if (expectOperand) {
                throw new Error("Dấu ngoặc không khớp");
            }
            tokens.push({ type: "right-paren" });
            expectOperand = false;
            index += 1;
            continue;
        }

        if (char === "-" && expectOperand) {
            tokens.push({ type: "operator", value: "neg" });
            index += 1;
            continue;
        }

        if (char === "+" && expectOperand) {
            index += 1;
            continue;
        }

        if (Object.prototype.hasOwnProperty.call(BINARY_OPERATORS, char)) {
            if (expectOperand) {
                throw new Error("Thiếu số hạng trước phép tính");
            }
            tokens.push({ type: "operator", value: char });
            expectOperand = true;
            index += 1;
            continue;
        }

        throw new Error("Ký tự không được hỗ trợ: " + char);
    }

    if (expectOperand) {
        throw new Error("Biểu thức chưa hoàn thành");
    }

    return tokens;
}

function precedenceOf(token) {
    if (token.value === "neg") {
        return UNARY_OPERATOR.precedence;
    }
    return BINARY_OPERATORS[token.value].precedence;
}

function isRightAssociative(token) {
    return token.value === "neg";
}

function toReversePolish(tokens) {
    var output = [];
    var stack = [];
    var index;

    for (index = 0; index < tokens.length; index += 1) {
        var token = tokens[index];

        if (token.type === "number") {
            output.push(token);
        } else if (token.type === "left-paren") {
            stack.push(token);
        } else if (token.type === "right-paren") {
            while (stack.length > 0 && stack[stack.length - 1].type !== "left-paren") {
                output.push(stack.pop());
            }
            if (stack.length === 0) {
                throw new Error("Dấu ngoặc không khớp");
            }
            stack.pop();
        } else {
            while (stack.length > 0 && stack[stack.length - 1].type === "operator") {
                var top = stack[stack.length - 1];
                var shouldPop = precedenceOf(top) > precedenceOf(token) ||
                    (precedenceOf(top) === precedenceOf(token) && !isRightAssociative(token));
                if (!shouldPop) {
                    break;
                }
                output.push(stack.pop());
            }
            stack.push(token);
        }
    }

    while (stack.length > 0) {
        var remaining = stack.pop();
        if (remaining.type === "left-paren") {
            throw new Error("Dấu ngoặc không khớp");
        }
        output.push(remaining);
    }

    return output;
}

function evaluateReversePolish(rpn) {
    var stack = [];
    var index;

    for (index = 0; index < rpn.length; index += 1) {
        var token = rpn[index];

        if (token.type === "number") {
            stack.push(token.value);
            continue;
        }

        if (token.value === "neg") {
            if (stack.length === 0) {
                throw new Error("Biểu thức không hợp lệ");
            }
            stack.push(-stack.pop());
            continue;
        }

        if (stack.length < 2) {
            throw new Error("Biểu thức không hợp lệ");
        }
        var right = stack.pop();
        var left = stack.pop();
        stack.push(BINARY_OPERATORS[token.value].apply(left, right));
    }

    if (stack.length !== 1) {
        throw new Error("Biểu thức không hợp lệ");
    }

    return stack[0];
}

function roundResult(value) {
    var precise = parseFloat(value.toPrecision(12));
    return precise === 0 ? 0 : precise;
}

function calculate(rawExpression) {
    var trimmed = rawExpression.trim();
    if (trimmed === "") {
        throw new Error("Chưa nhập biểu thức");
    }
    if (trimmed.length > MAX_EXPRESSION_LENGTH) {
        throw new Error("Biểu thức quá dài");
    }

    var value = evaluateReversePolish(toReversePolish(tokenize(normalize(trimmed))));
    if (!isFinite(value)) {
        throw new Error("Kết quả vượt quá giới hạn");
    }

    return roundResult(value);
}

