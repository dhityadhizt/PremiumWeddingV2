import {data} from "../assets/data/data.js";
import {monthNameToNumber} from "../utils/helper.js";

export const home = () => {
    const homeContainer = document.querySelector('.home');
    if (!homeContainer) return;

    const homeWrap = homeContainer.querySelector('.home-wrap') || homeContainer;
    const figureElement = homeWrap.querySelector('figure');
    const timeElement = homeWrap.querySelector('h3');
    const homeTime = homeWrap.querySelector('.home-time');
    const calendarAnchor = homeWrap.querySelector('a');

    let intervalId = null;

    const generateFigureContent = ({bride}) => {
        const {L: {name: brideLName}, P: {name: bridePName}, couple: coupleImage} = bride;
        return `
            <figcaption>
                ${brideLName.split(' ')[0]} &amp; ${bridePName.split(' ')[0]}
            </figcaption>
            <div class="arch-image-wrap">
                <img src="${coupleImage}" alt="couple animation">
            </div>`;
    };

    const generateTimeContent = ({time}) => {
        const {year, month, date, day} = time.reception;
        return `
        <time datetime="${year}-${String(monthNameToNumber(month)).padStart(2, '0')}-${String(date).padStart(2, '0')}">
            ${day}, ${date} ${month} ${year}
        </time>`;
    };

    const generateCountdownMarkup = (days, hours, minutes, seconds) => {
        return `<div>
                    <p>${days}<br><span>Hari</span></p>
                </div>
                <div>
                    <p>${hours}<br><span>Jam</span></p>
                </div>
                <div>
                    <p>${minutes}<br><span>Menit</span></p>
                </div>
                <div>
                    <p>${seconds}<br><span>Detik</span></p>
                </div>`;
    };

    const updateCountdown = (endTime, targetEl) => {
        if (!targetEl) return;
        const now = new Date().getTime();
        const distance = endTime - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (distance < 0) {
            if (intervalId) clearInterval(intervalId);
            targetEl.innerHTML = generateCountdownMarkup(0, 0, 0, 0);
        } else {
            targetEl.innerHTML = generateCountdownMarkup(days, hours, minutes, seconds);
        }
    };

    const startCountdown = (targetEl, timeData) => {
        const {year, month, date} = timeData.reception;
        const endTime = new Date(`${String(year)}-${String(monthNameToNumber(month)).padStart(2, '0')}-${String(date).padStart(2, '0')}T00:00:00`);

        updateCountdown(endTime, targetEl);
        intervalId = setInterval(() => updateCountdown(endTime, targetEl), 1000);
    };

    const initializeHome = () => {
        const {bride, time, link} = data;
        if (figureElement) figureElement.innerHTML = generateFigureContent({bride});
        if (timeElement) timeElement.innerHTML = generateTimeContent({time});
        if (calendarAnchor) calendarAnchor.href = link.calendar;
        startCountdown(homeTime, time);
    };

    initializeHome();
};
