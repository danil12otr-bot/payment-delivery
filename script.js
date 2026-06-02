function checkForm() {
	var name = document.getElementById("name").value;
	var phone = document.getElementById("phone").value;
    var agreement = document.getElementById("agreement");
	 
	var namePattern = /^[А-ЯЁ][а-яё]+$/;
	var phonePattern = /^\+7\(\d{3}\)\s\d{3}\s\d{2}\s\d{2}$/;
	
	var errors = [];
	
	clearFieldBack();
	
	if (name == '') {
		errors.push("Введите имя");
		highlightField("name");
	} else if (!namePattern.test(name)) {
        errors.push("Некорректное имя");
		highlightField("name");
    }
	
    if (phone == '') {
        errors.push("Введите номер телефона");
		highlightField("phone");
    } else if (!phonePattern.test(phone)) {
		errors.push("Некорректный формат номера телефона");
		highlightField("phone");
	}

    if (!agreement.checked) {
        errors.push("Необходимо дать согласие на обработку персональных данных");
        highlightField("agreement");
    }
	
	var errorContainer = document.getElementById("formErrors");
	
	if (errors.length > 0) {
        errorContainer.innerHTML = errors.join("<br>");
        errorContainer.style.display = "block";
        return false;
	} else {
		errorContainer.innerHTML = "";
        errorContainer.style.display = "none";
        return true;
	}
}

function clearFieldBack() {
    var fields = ["name", "phone"];
    for (var i = 0; i < fields.length; i++) {
        var field = document.getElementById(fields[i]);
        if (field) {
            field.style.border = "";
            field.style.backgroundColor = "";
        }
    }
}

function highlightField(fieldId) {
    var field = document.getElementById(fieldId);
    if (field) {
        field.style.border = "2px solid red";
        field.style.backgroundColor = "#ffe6e6";
    }
}

function checkAddForm() {
	var title = document.getElementById("title-form").value;
	var description = document.getElementById("description-form").value;
    var image = document.getElementById("image-form");
    var paymentRadio = document.getElementById("payment-radio");
    var deliveryRadio = document.getElementById("delivery-radio");
	 
	var titlePattern = /^[А-Яа-яЁёA-Za-z0-9\s\-]{3,50}$/;
	var descriptionPattern = /^[А-Яа-яЁёA-Za-z0-9\s,.\-]{5,200}$/;
    var imagePattern = /\.(png|jpg|jpeg|svg|webp)$/i;
	
	var errors = [];
	
	clearFieldBackAddForm();
	
	if (title == '') {
		errors.push("Введите название");
		highlightFieldAddForm("title-form");
	} else if (!titlePattern.test(title)) {
        errors.push("Некорректное название");
		highlightFieldAddForm("title-form");
    }
	
    if (description == '') {
        errors.push("Введите описание");
		highlightFieldAddForm("description-form");
    } else if (!descriptionPattern.test(description)) {
		errors.push("Некорректное описание");
		highlightFieldAddForm("description-form");
	}

    if (paymentRadio.checked) {
        if (image.value.trim() == '') {
            errors.push("Введите путь к иконке");
            highlightFieldAddForm("image-form");
        } else if (!imagePattern.test(image.value.trim())) {
            errors.push("Некорректный формат изображения");
            highlightFieldAddForm("image-form");
        }
    }

    if (!paymentRadio.checked && !deliveryRadio.checked) {
        errors.push("Выберите тип варианта");
    }

	var errorContainer = document.getElementById("addFormErrors");
	
	if (errors.length > 0) {
        errorContainer.innerHTML = errors.join("<br>");
        errorContainer.style.display = "block";
        return false;
	} else {
		errorContainer.innerHTML = "";
        errorContainer.style.display = "none";
        return true;
	}
}

function clearFieldBackAddForm() {
    var fields = ["title-form", "description-form", "image-form"];

    for (var i = 0; i < fields.length; i++) {
        var field = document.getElementById(fields[i]);

        if (field) {
            field.style.border = "";
            field.style.backgroundColor = "";
        }
    }
}

function highlightFieldAddForm(fieldId) {
    var field = document.getElementById(fieldId);

    if (field) {
        field.style.border = "2px solid red";
        field.style.backgroundColor = "#ffe6e6";
    }
}

function getDataAddForm() {
    var title = document.getElementById("title-form").value;
    var description = document.getElementById("description-form").value;
    var selectedType = document.querySelector('input[name="variant-type"]:checked');
    var type = selectedType ? selectedType.value : "";
    var icon = "";

    if (type == "payment") {
        icon = "images/" + document.getElementById("image-form").value;
    }

    return {
        title : title,
        description : description,
        icon : icon,
        type : type
    };
}

function saveVariant() {
    var item = getDataAddForm();
    var variants = JSON.parse(localStorage.getItem("variants")) || [];

    variants.push(item);

    localStorage.setItem("variants", JSON.stringify(variants));
}

function renderVariants() {
    var paymentContainer = document.getElementById("payment-container");
    var deliveryContainer = document.getElementById("delivery-container");

    paymentContainer.innerHTML = "";
    deliveryContainer.innerHTML = "";

    var variants = JSON.parse(localStorage.getItem("variants")) || [];

    for (var i = 0; i < variants.length; i++) {
        var item = variants[i];

        var cardClass;

        if (item.type == "payment") {
            cardClass = "payment-card";
        } else {
            cardClass = "delivery-card";
        }

        var iconHtml = "";

        if (item.icon != "") {
            iconHtml = '<img src="' + item.icon + '">';
        }

        var card = 
        '<div class="' + cardClass + '">' +
            '<div class="card-header">' +
                '<p class="title">' + item.title + '</p>' +
                iconHtml +
            '</div>' +
            '<p class="description">' + item.description + '</p>' +
        '</div>';

        if (item.type == "payment") {
            paymentContainer.innerHTML += card;
        } else if (item.type == "delivery") {
            deliveryContainer.innerHTML += card;
        }
    }
}

function toggleIconField() {
    var paymentRadio = document.getElementById("payment-radio");
    var iconBlock = document.getElementById("icon-block");

    if (paymentRadio.checked) {
        iconBlock.style.display = "block";
    } else {
        iconBlock.style.display = "none";
    }
}

document.addEventListener("DOMContentLoaded", function() {
    renderVariants();

    document.getElementById("payment-radio").addEventListener("change", toggleIconField);

    document.getElementById("delivery-radio").addEventListener("change", toggleIconField);

    toggleIconField();

    var form = document.getElementById("questions-form");
    
	if (form) {
        form.addEventListener("submit", function(event) {
            if (!checkForm()) {
                event.preventDefault();
            }
        });
    }

    var form = document.getElementById("add-form");
    
	if (form) {
        form.addEventListener("submit", function(event) {
            if (!checkAddForm()) {
                event.preventDefault();
                return;

            } else {
                event.preventDefault();

                saveVariant();
                renderVariants();

                document.getElementById("title-form").value = "";
                document.getElementById("description-form").value = "";
                document.getElementById("image-form").value = "";

                document.getElementById("payment-radio").checked = false;
                document.getElementById("delivery-radio").checked = false;

                toggleIconField();

                document.getElementById("addFormErrors").innerHTML = "";
            }
        });
    }
});