
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled'); // إضافة الكلاس عند التمرير
    } else {
        navbar.classList.remove('scrolled'); // إزالة الكلاس إذا كان السحب أقل من 50 بيكسل
    }
});

function reveal() {
    var reveals = document.querySelectorAll(".animate");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("visible");
        } else {
            reveals[i].classList.remove("visible");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal();

function addToCart() {
    var alertBox = document.getElementById("cartAlert");
    alertBox.style.display = "block";
    setTimeout(function () {
        alertBox.style.display = "none";
    }, 3000);
}

function showTab(event, tabId) {
    var tabs = document.getElementsByClassName("tab");
    var contents = document.getElementsByClassName("tab-content");

    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    for (var i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }

    event.currentTarget.classList.add("active");
    document.getElementById(tabId).classList.add("active");
}

// لما تضغط علي ايقونة الاعدات تظهر الالوان
document.getElementById("settingsIcon").addEventListener("click", function () {
    var panel = document.getElementById("colorPanel");
    panel.style.display = panel.style.display === "flex" ? "none" : "flex";
});

// لما تختار لون الnav barيتغير لونه
document.querySelectorAll(".color-option").forEach(function (option) {
    option.addEventListener("click", function () {
        var chosenColor = option.getAttribute("data-color");
        document
            .querySelectorAll(".navbar .nav-link, .navbar-brand ,footer")
            .forEach(function (el) {
                el.style.color = chosenColor;
            });
        document.getElementById("colorPanel").style.display = "none";
    });
});

// دالة السهم علشان يسكرول لفوقق
function slowScrollToTop(duration) {
    const start = window.pageYOffset;
    const startTime = performance.now();

    function scroll() {
        const now = performance.now();
        const time = Math.min(1, (now - startTime) / duration);
        // معادلة تسريع بسيطة 
        const timeFunction = time * (2 - time);
        window.scrollTo(0, Math.floor(start * (1 - timeFunction)));
        if (time < 1) {
            requestAnimationFrame(scroll);
        }
    }
    requestAnimationFrame(scroll);
}

// زمن لما تسكرول
document.getElementById("scrollUpIcon").addEventListener("click", function () {
    slowScrollToTop(300);
});
