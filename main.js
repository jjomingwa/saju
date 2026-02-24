// Initialize Lunar library shortcut if available
// The library exposes 'Lunar', 'Solar', 'HolidayUtil' etc. globally

document.addEventListener('DOMContentLoaded', () => {
    if (typeof Solar === 'undefined' || typeof Lunar === 'undefined') {
        alert("라이브러리 로드 중 오류가 발생했습니다. 새로고침 해주세요.");
        return;
    }

    const form = document.getElementById('saju-form');
    const inputSection = document.getElementById('input-section');
    const resultSection = document.getElementById('result-section');
    const resetBtn = document.getElementById('reset-btn');

    // Default to today's date
    const today = new Date();
    document.getElementById('birthDate').valueAsDate = today;
    document.getElementById('birthTime').value = "12:00";

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        calculateSaju();
    });

    resetBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        inputSection.style.display = 'block'; 
        // Clear previous results slightly if needed
    });
});

function calculateSaju() {
    const name = document.getElementById('name').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const calendarType = document.querySelector('input[name="calendarType"]:checked').value;
    const birthDate = document.getElementById('birthDate').value;
    const birthTime = document.getElementById('birthTime').value;

    if (!birthDate || !birthTime) {
        alert("생년월일과 태어난 시를 모두 입력해주세요.");
        return;
    }

    const [year, month, day] = birthDate.split('-').map(Number);
    const [hour, minute] = birthTime.split(':').map(Number);

    let lunarDate;

    try {
        if (calendarType === 'solar') {
            // Solar -> Lunar for Saju calculation
            const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
            lunarDate = solar.getLunar();
        } else {
            // Lunar input
            lunarDate = Lunar.fromYmdHms(year, month, day, hour, minute, 0);
        }
    } catch (e) {
        console.error(e);
        alert("날짜 변환 중 오류가 발생했습니다. 입력을 확인해주세요.");
        return;
    }

    // Get The Four Pillars (Gan-Zhi)
    const yearGanZhi = lunarDate.getYearInGanZhi();
    const monthGanZhi = lunarDate.getMonthInGanZhi();
    const dayGanZhi = lunarDate.getDayInGanZhi();
    const timeGanZhi = lunarDate.getTimeInGanZhi();

    // Display Pillars
    updatePillar('year-pillar', yearGanZhi);
    updatePillar('month-pillar', monthGanZhi);
    updatePillar('day-pillar', dayGanZhi);
    updatePillar('hour-pillar', timeGanZhi);

    // Interpretations
    const ilGan = dayGanZhi.charAt(0); // Day Stem (The Self)
    const ilJi = dayGanZhi.charAt(1);  // Day Branch (The Spouse/Base)

    // Gather all 8 characters
    const allChars = [
        yearGanZhi.charAt(0), yearGanZhi.charAt(1),
        monthGanZhi.charAt(0), monthGanZhi.charAt(1),
        dayGanZhi.charAt(0), dayGanZhi.charAt(1),
        timeGanZhi.charAt(0), timeGanZhi.charAt(1)
    ];

    const interpretation = getInterpretation(ilGan, ilJi, allChars);
    
    document.getElementById('result-name').textContent = `${name}님의 사주 (Destiny)`;
    document.getElementById('result-summary').textContent = `${year}년 ${month}월 ${day}일 ${hour}:${minute} (${calendarType === 'solar' ? '양력' : '음력'}) - ${gender === 'male' ? '남' : '여'}`;
    
    document.getElementById('elements-desc').innerHTML = interpretation.elementAnalysis;
    document.getElementById('fortune-text').innerHTML = interpretation.reading;

    // Switch Views
    document.getElementById('input-section').style.display = 'none';
    document.getElementById('result-section').classList.remove('hidden');
}

function updatePillar(elementId, ganZhi) {
    const el = document.getElementById(elementId);
    el.querySelector('.gan').textContent = ganZhi.charAt(0); 
    el.querySelector('.ji').textContent = ganZhi.charAt(1);  
}

// Basic Knowledge Base
const ELEMENTS = {
    '甲': 'Wood', '乙': 'Wood',
    '丙': 'Fire', '丁': 'Fire',
    '戊': 'Earth', '己': 'Earth',
    '庚': 'Metal', '辛': 'Metal',
    '壬': 'Water', '癸': 'Water'
};

const BRANCH_ELEMENTS = {
    '子': 'Water', '丑': 'Earth', '寅': 'Wood', '卯': 'Wood',
    '辰': 'Earth', '巳': 'Fire', '午': 'Fire', '未': 'Earth',
    '申': 'Metal', '酉': 'Metal', '戌': 'Earth', '亥': 'Water'
};

const ANIMALS = {
    '子': 'Rat (쥐)', '丑': 'Ox (소)', '寅': 'Tiger (호랑이)', '卯': 'Rabbit (토끼)',
    '辰': 'Dragon (용)', '巳': 'Snake (뱀)', '午': 'Horse (말)', '未': 'Sheep (양)',
    '申': 'Monkey (원숭이)', '酉': 'Rooster (닭)', '戌': 'Dog (개)', '亥': 'Pig (돼지)'
};

function getInterpretation(ilGan, ilJi, allChars) {
    // 1. Five Elements Count
    const counts = { 'Wood': 0, 'Fire': 0, 'Earth': 0, 'Metal': 0, 'Water': 0 };
    
    allChars.forEach(char => {
        let el = ELEMENTS[char] || BRANCH_ELEMENTS[char];
        if (el) counts[el]++;
    });

    // Generate Element Analysis HTML
    let elementHtml = `<div class="element-bars">`;
    for (const [el, count] of Object.entries(counts)) {
        const percentage = (count / 8) * 100;
        let color = '#ccc';
        if(el === 'Wood') color = '#4caf50'; // Green
        if(el === 'Fire') color = '#f44336'; // Red
        if(el === 'Earth') color = '#ffeb3b'; // Yellow
        if(el === 'Metal') color = '#9e9e9e'; // Grey/White
        if(el === 'Water') color = '#2196f3'; // Blue

        elementHtml += `
            <div class="element-row">
                <span class="element-name">${el} (${count})</span>
                <div class="progress-bar"><div style="width: ${percentage}%; background-color: ${color};"></div></div>
            </div>
        `;
    }
    elementHtml += `</div>`;

    // 2. Reading
    let reading = "";
    
    // Day Master Analysis
    const myElement = ELEMENTS[ilGan];
    reading += `<p class="highlight">당신은 <strong>${ilGan} (${myElement})</strong> 일간입니다.</p>`;
    
    switch (ilGan) {
        case '甲': reading += "대들보와 같은 곧은 성품입니다. 리더십이 있고 굽히지 않는 기상이 있습니다. "; break;
        case '乙': reading += "끈질긴 생명력을 가진 화초입니다. 유연하고 적응력이 뛰어나며 현실적입니다. "; break;
        case '丙': reading += "세상을 비추는 태양입니다. 열정적이고 예의가 바르며 화끈한 성격입니다. "; break;
        case '丁': reading += "어둠을 밝히는 촛불입니다. 섬세하고 봉사 정신이 투철하며 집중력이 강합니다. "; break;
        case '戊': reading += "넓은 대지나 큰 산입니다. 포용력이 있고 신용을 중시하며 묵직합니다. "; break;
        case '己': reading += "비옥한 전답입니다. 실속이 있고 다재다능하며 남을 잘 이해합니다. "; break;
        case '庚': reading += "단단한 바위나 무쇠입니다. 의리가 있고 결단력이 강하며 공정합니다. "; break;
        case '辛': reading += "반짝이는 보석입니다. 예민하고 깔끔하며, 섬세한 감수성을 지녔습니다. "; break;
        case '壬': reading += "도도히 흐르는 강물입니다. 지혜롭고 스케일이 크며 유연한 사고를 가졌습니다. "; break;
        case '癸': reading += "대지를 적시는 단비입니다. 조용하고 지혜로우며, 상황 대처 능력이 뛰어납니다. "; break;
    }
    
    reading += `<br><br><p>당신의 배우자 자리(일지)는 <strong>${ilJi} (${ANIMALS[ilJi]})</strong>입니다.</p>`;
    // (Existing Switch for ilJi could go here or be simplified)

    // Add advice based on missing elements
    const missing = Object.keys(counts).filter(k => counts[k] === 0);
    if (missing.length > 0) {
        reading += `<br><br><p class="advice"><strong>조언:</strong> 사주에 <strong>${missing.join(', ')}</strong> 기운이 부족합니다. 
        해당 기운을 보완하는 색상이나 취미를 가지면 좋습니다.</p>`;
    } else {
        reading += `<br><br><p class="advice"><strong>조언:</strong> 오행이 골고루 분포되어 있어 균형 잡힌 사주입니다.</p>`;
    }

    return { elementAnalysis: elementHtml, reading };
}
