(function () {
    var template =
        '<div class="start">' +
            '<p>Сеть клиник Томской области</p>' +
            '<div class="i">' +
                '<i class="fa-regular fa-eye"></i>' +
                '<p>Версия для слабовидящих</p>' +
            '</div>' +
            '<div class="button">' +
                '<p class="num">+ 7 (978) 00-00-000</p>' +
                '<button class="btn">Записаться на прием</button>' +
            '</div>' +
        '</div>' +
        '<div class="start2">' +
            '<img src="/images/image 1.png">' +
            '<p>Врачи</p>' +
            '<p>Услуги</p>' +
            '<p>Диагностика</p>' +
            '<p>Анализы</p>' +
            '<p>Анализы</p>' +
            '<p>Пациентам</p>' +
            '<p>О клинике</p>' +
            '<p>Отзывы</p>' +
            '<p>Контакты</p>' +
            '<img src="/images/burger.png" class="dn">' +
        '</div>' +
        '<div class="menu">' +
            '<p>Главная ></p>' +
            '<a href="./page1.html">Анализы</a>' +
            '<a href="./page2.html">Направление</a>' +
            '<a href="./page3.html">Наши акции</a>' +
        '</div>';

    function render() {
        var host = document.querySelector('.all');
        if (host) {
            host.innerHTML = template;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }
})();
