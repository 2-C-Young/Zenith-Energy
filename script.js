// Translation Dictionary
const translations = {
    ko: {
        nav_home: "홈페이지",
        nav_products: "제품",
        nav_story: "스토리",
        nav_contact: "문의",
        hero_title: 'UNLEASH YOUR<br><span style="color: var(--primary);">ULTIMATE POWER</span>',
        hero_subtitle: "천연 카페인과 타우린의 완벽한 조화. <br>단 한 캔으로 당신의 한계를 뛰어넘으세요.",
        hero_btn: "지금 시작하기",
        benefits_title: "WHY ZENITH?",
        benefit1_title: "집중력 강화",
        benefit1_desc: "고도의 집중력이 필요한 순간, 뇌의 활성화를 도와 최상의 판단력을 유지하게 합니다.",
        benefit2_title: "지구력 향상",
        benefit2_desc: "아드레날린 분비를 촉진하고 지방 연산을 도와 근육에 지속적인 에너지를 공급합니다.",
        benefit3_title: "빠른 회복",
        benefit3_desc: "BCAA와 비타민 B군이 함유되어 격렬한 운동 후 근육 피로를 빠르게 해소합니다.",
        benefit4_title: "폭발적 에너지",
        benefit4_desc: "단시간에 폭발적인 힘이 필요한 운동 선수들을 위해 설계된 강력한 포뮬러입니다.",
        products_title: "CHOOSE YOUR FLAVOR",
        prod1_title: "NEON LIME",
        prod1_desc: "입안 가득 퍼지는 상큼한 라임과 시트러스의 강렬한 스파크.",
        prod2_title: "MIDNIGHT BERRY",
        prod2_desc: "야생 베리의 깊은 달콤함과 은은한 향이 어우러진 매혹적인 맛.",
        prod3_title: "ELECTRIC ORANGE",
        prod3_desc: "강렬한 햇살을 머금은 만다린 오렌지의 활기찬 에너지.",
        prod4_title: "COSMIC GRAPE",
        prod4_desc: "은하계를 담은 듯한 신비롭고 진한 프리미엄 포도 맛.",
        cart_btn: "카트에 담기",
        story_title: "OUR STORY",
        story_p1: "에너지 드링크의 역사는 단순한 음료의 탄생이 아닌, '한계를 극복하려는 인간의 열망'에서 시작되었습니다. 제2차 세계대전 직후, 지친 노동자들의 피로를 회복시키기 위해 일본에서 시작된 기능성 토닉은 현대에 이르러 전 세계인의 라이프스타일을 바꾸어 놓았습니다.",
        story_p2: '우리는 질문했습니다. "왜 에너지는 항상 인위적이어야 하는가?" <br> ZENITH는 건강한 에너지의 공존을 꿈꾸며 탄생했습니다. 과도한 당분을 줄이고, 자연에서 온 카페인과 인체에 필수적인 아미노산을 조합하여 운동 선수뿐만 아니라 열정적으로 살아가는 모든 이들을 위한 프리미엄 에너지를 완성했습니다.',
        story_p3: "오늘의 당신이 어제보다 더 멀리 갈 수 있도록, ZENITH가 당신의 곁에서 불꽃을 지펴드리겠습니다.",
        contact_text: "제품 및 대량 구매 문의",
        added_to_cart: "이(가) 카트에 담겼습니다!",
        in_cart: "담겼음 ✓"
    },
    en: {
        nav_home: "Home",
        nav_products: "Products",
        nav_story: "Story",
        nav_contact: "Contact",
        hero_title: 'UNLEASH YOUR<br><span style="color: var(--primary);">ULTIMATE POWER</span>',
        hero_subtitle: "Perfect harmony of natural caffeine and taurine. <br>Overcome your limits with just one can.",
        hero_btn: "Get Started",
        benefits_title: "WHY ZENITH?",
        benefit1_title: "Enhanced Focus",
        benefit1_desc: "At moments requiring high concentration, it activates the brain to maintain peak judgment.",
        benefit2_title: "Stamina Boost",
        benefit2_desc: "Promotes adrenaline secretion and fat oxidation to provide sustained energy to muscles.",
        benefit3_title: "Fast Recovery",
        benefit3_desc: "Contains BCAAs and B-Vitamins to quickly relieve muscle fatigue after intense workouts.",
        benefit4_title: "Explosive Power",
        benefit4_desc: "A powerful formula designed for athletes who need explosive power in short bursts.",
        products_title: "CHOOSE YOUR FLAVOR",
        prod1_title: "NEON LIME",
        prod1_desc: "An intense spark of fresh lime and citrus that fills your mouth.",
        prod2_title: "MIDNIGHT BERRY",
        prod2_desc: "A charming taste with the deep sweetness and subtle aroma of wild berries.",
        prod3_title: "ELECTRIC ORANGE",
        prod3_desc: "Vibrant energy of mandarin orange infused with intense sunlight.",
        prod4_title: "COSMIC GRAPE",
        prod4_desc: "A mysterious and deep premium grape flavor like the galaxy itself.",
        cart_btn: "Add to Cart",
        story_title: "OUR STORY",
        story_p1: "The history of energy drinks is not just about a beverage, but born from the human desire to overcome limits. After WWII, functional tonics started in Japan to recover weary workers, evolving into a global lifestyle.",
        story_p2: 'We asked: "Why must energy always be artificial?" <br> ZENITH was born dreaming of healthy energy. Reducing excess sugar and combining natural caffeine with essential amino acids, we created premium energy for athletes and everyone living passionately.',
        story_p3: "So you can go further than yesterday, ZENITH will spark the fire by your side.",
        contact_text: "Product & Wholesale Inquiry",
        added_to_cart: "has been added to cart!",
        in_cart: "Added ✓"
    }
};

let currentLang = 'ko';

function setLanguage(lang) {
    currentLang = lang;
    
    // Update language buttons UI
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.innerText.toLowerCase() === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Update document title
    document.title = lang === 'ko' ? "ZENITH ENERGY | 당신의 에너지를 깨우세요" : "ZENITH ENERGY | Unleash Your Power";
    
    // Close mobile menu if open
    document.getElementById('nav-links').classList.remove('active');
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active');
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Intersection Observer for fade-in animations
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.benefit-card, .product-card, .story-container').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Cart button simulation
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-cart')) {
        const product = e.target.parentElement.querySelector('h3').innerText;
        alert(`${product} ${translations[currentLang].added_to_cart}`);
        
        const originalText = translations[currentLang].cart_btn;
        e.target.innerText = translations[currentLang].in_cart;
        e.target.style.background = 'var(--primary)';
        e.target.style.color = 'var(--dark)';
        
        setTimeout(() => {
            e.target.innerText = originalText;
            e.target.style.background = 'transparent';
            e.target.style.color = 'var(--primary)';
        }, 2000);
    }
});
