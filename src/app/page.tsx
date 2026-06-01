"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Главная",
          id: "hero",
        },
        {
          name: "Услуги",
          id: "about",
        },
        {
          name: "Преимущества",
          id: "features",
        },
        {
          name: "Каталог",
          id: "gallery",
        },
        {
          name: "Цены",
          id: "pricing",
        },
        {
          name: "Отзывы",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Контакты",
          id: "contact",
        },
      ]}
      brandName="Shater Aktobe"
      button={{
        text: "Связаться в WhatsApp",
        href: "https://wa.me/77767744515",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Shater Aktobe"
      description="Идеальные шатры для ваших мероприятий в Актобе. Организуем события любого масштаба под ключ: от свадьбы до корпоратива."
      buttons={[
        {
          text: "Получить консультацию",
          href: "https://wa.me/77767744515",
        },
        {
          text: "Посмотреть галерею",
          href: "#gallery",
        },
      ]}
      buttonAnimation="opacity"
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EXX54yBtODqqFEY6IgJkf6LCG2/uploaded-1780325723140-g48v63p1.jpg"
      imageAlt="Большой белый шатер для мероприятий"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Shater Aktobe: Ваш Партнер в Организации Идеальных Мероприятий"
      description={[
        "Мы предлагаем полный спектр услуг по аренде и оснащению шатров для любого события в Актобе. От небольших семейных праздников до масштабных корпоративов и свадеб — ваше мероприятие пройдет безупречно.",
        "Наши услуги включают: аренду современных шатров, доставку, профессиональный монтаж и демонтаж, а также полное оснащение освещением, мебелью, посудой и кухонным оборудованием (казаны, титаны).",
        "Мы готовы организовать мероприятие для: свадеб, тоев, корпоративов, ярмарок, фестивалей, частных праздников, выставок и любых выездных мероприятий, где требуется комфортное и стильное пространство.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Красивые современные шатры",
          description: "Элегантный дизайн и безупречный внешний вид наших шатров станут украшением любого торжества.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxurious-wedding-ceremony-hall_181624-59290.jpg",
          buttonText: "Подробнее",
          titleImageSrc: "",
        },
        {
          title: "Надежные и устойчивые конструкции",
          description: "Наши шатры выдерживают любые погодные условия Актобе, обеспечивая безопасность и комфорт гостей.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-campers-working-together_23-2148456492.jpg",
          buttonText: "Подробнее",
          titleImageSrc: "",
        },
        {
          title: "Большой опыт организации мероприятий",
          description: "Многолетний опыт позволяет нам предвидеть все нюансы и гарантировать успешное проведение вашего события.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-dancing-party_23-2148231993.jpg",
          buttonText: "Подробнее",
          titleImageSrc: "",
        },
        {
          title: "Полное оснащение под ключ",
          description: "Мы берем на себя все заботы по организации: от шатра до мельчайших деталей интерьера и посуды.",
          imageSrc: "http://img.b2bpic.net/free-photo/scenic-view-private-sandy-beach-with-sun-beds-from-sea-mountains-amara-dols-vita-luxury-hotel-resort-tekirova-kemer-turkey_146671-18729.jpg",
          buttonText: "Подробнее",
          titleImageSrc: "",
        },
        {
          title: "Быстрый монтаж и демонтаж",
          description: "Экономим ваше время благодаря оперативной установке и демонтажу шатров без лишних хлопот.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-outdoors-setting-tent_23-2148704492.jpg",
          buttonText: "Подробнее",
          titleImageSrc: "",
        },
      ]}
      title="Наши Преимущества: Почему выбирают Shater Aktobe"
      description="Мы гарантируем безупречность каждого мероприятия благодаря нашему опыту, вниманию к деталям и премиальному оборудованию."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Шатер для свадьбы",
          price: "От 100 000 ₸",
          variant: "5x10м, 50 человек",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EXX54yBtODqqFEY6IgJkf6LCG2/uploaded-1780325723139-66uy0cbx.jpg",
          imageAlt: "Интерьер большого шатра для свадьбы с накрытыми столами",
        },
        {
          id: "p2",
          name: "Установка шатра",
          price: "Доставка и монтаж",
          variant: "Любой размер",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EXX54yBtODqqFEY6IgJkf6LCG2/uploaded-1780325723140-cbcl9ekr.jpg",
          imageAlt: "Процесс установки шатра на открытой местности",
        },
        {
          id: "p3",
          name: "Шатры на выезд",
          price: "По запросу",
          variant: "Компактный 5х5м",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EXX54yBtODqqFEY6IgJkf6LCG2/uploaded-1780325723140-dbrn82ud.jpg",
          imageAlt: "Отдельно стоящий шатер на зеленой поляне под облачным небом",
        },
        {
          id: "p4",
          name: "Праздничный интерьер",
          price: "По запросу",
          variant: "Декор и оснащение",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EXX54yBtODqqFEY6IgJkf6LCG2/uploaded-1780325723140-96oenpgm.jpg",
          imageAlt: "Накрытый стол внутри шатра с праздничным декором и люстрой",
        },
        {
          id: "p5",
          name: "Шатер для тоя",
          price: "От 70 000 ₸",
          variant: "6x6м, 30 человек",
          imageSrc: "http://img.b2bpic.net/free-photo/young-boy-playing-guitar-his-girlfriend_1157-1289.jpg",
          imageAlt: "Маленький шатер на газоне, окруженный деревьями",
        },
        {
          id: "p6",
          name: "Оформление мероприятия",
          price: "Полный сервис",
          variant: "Индивидуальный дизайн",
          imageSrc: "http://img.b2bpic.net/free-photo/chandelier-with-flowers-greenery-hangs-dinner-table_8353-1271.jpg",
          imageAlt: "Шатры для мероприятий в Актобе",
        },
      ]}
      title="Наши Шатры и Реализованные Проекты"
      description="Оцените качество и красоту наших шатров, а также масштаб проведенных мероприятий, которые мы помогли организовать."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          badge: "Стандарт",
          price: "60 000 ₸",
          subtitle: "Шатер 5×5 м",
          buttons: [
            {
              text: "Заказать",
              href: "https://wa.me/77767744515",
            },
          ],
          features: [
            "Площадь 25 м²",
            "Идеально для 10-20 человек",
            "Включает газон",
            "Доставка и монтаж (по Актобе)",
          ],
        },
        {
          id: "p2",
          badge: "Оптимальный",
          price: "70 000 ₸",
          subtitle: "Шатер 6×6 м",
          buttons: [
            {
              text: "Заказать",
              href: "https://wa.me/77767744515",
            },
          ],
          features: [
            "Площадь 36 м²",
            "Для 20-30 человек",
            "Включает газон",
            "Доставка и монтаж (по Актобе)",
          ],
        },
        {
          id: "p3",
          badge: "Премиум",
          badgeIcon: Sparkles,
          price: "200 000 ₸",
          subtitle: "Шатер 5×10 м (до 50 чел.)",
          buttons: [
            {
              text: "Заказать",
              href: "https://wa.me/77767744515",
            },
          ],
          features: [
            "Площадь 50 м²",
            "Для 30-50 человек",
            "Столы, стулья, посуда",
            "Газон, казан, титан",
            "Полное оснащение",
          ],
        },
        {
          id: "p4",
          badge: "Эксклюзив",
          badgeIcon: Award,
          price: "300 000 ₸",
          subtitle: "Шатер 6×10 м (до 80 чел.)",
          buttons: [
            {
              text: "Заказать",
              href: "https://wa.me/77767744515",
            },
          ],
          features: [
            "Площадь 60 м²",
            "Для 50-80 человек",
            "Столы, стулья, посуда",
            "Газон, казан, титан",
            "VIP-оснащение",
          ],
        },
      ]}
      title="Гибкие Пакеты Аренды Шатров"
      description="Выберите идеальный шатер и комплектацию для вашего события в Актобе. Наши цены доступны и прозрачны."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Айгерим С.",
          role: "Организатор свадьбы",
          company: "Aktobe Events",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-playing-poker-casino_23-2151831056.jpg",
          imageAlt: "Фото Айгерим С.",
        },
        {
          id: "t2",
          name: "Бауыржан К.",
          role: "Директор по маркетингу",
          company: "Progress Corp.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/charismatic-male-pondering-while-holding-cup-coffee-his-hand_23-2148112118.jpg",
          imageAlt: "Фото Бауыржана К.",
        },
        {
          id: "t3",
          name: "Сауле Ж.",
          role: "Частный клиент",
          company: "День рождения",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/girl-eating-ice-cream-laughing-portrait-young-woman-sitting-park-sunny-day-eating-icecream-looking-camera-wearing-glasses-enjoying-summer-proposing-camera-summer-lifestyle-concept_197531-30454.jpg",
          imageAlt: "Фото Сауле Ж.",
        },
        {
          id: "t4",
          name: "Ерлан Д.",
          role: "Молодожен",
          company: "Свадьба мечты",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-couple-smiling_1153-105.jpg",
          imageAlt: "Фото Ерлана Д.",
        },
        {
          id: "t5",
          name: "Динара Р.",
          role: "Event-менеджер",
          company: "Global Expo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/empty-floor-with-modern-business-office-building_1127-2896.jpg",
          imageAlt: "Фото Динары Р.",
        },
      ]}
      kpiItems={[
        {
          value: "100+",
          label: "Успешных мероприятий",
        },
        {
          value: "99%",
          label: "Довольных клиентов",
        },
        {
          value: "5 лет",
          label: "Опыта на рынке",
        },
      ]}
      title="Что Говорят Наши Клиенты"
      description="Доверие клиентов — наша главная ценность. Прочтите отзывы тех, кто уже выбрал Shater Aktobe для своих особых моментов."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Какие размеры шатров доступны для аренды?",
          content: "Мы предлагаем шатры различных размеров: 5×5 м, 6×6 м, 5×10 м и 6×10 м. Мы подберем идеальный размер под количество ваших гостей и формат мероприятия.",
        },
        {
          id: "q2",
          title: "Что входит в стоимость аренды шатра?",
          content: "Базовая стоимость включает аренду шатра и газон. В пакеты для больших шатров (5×10 м, 6×10 м) дополнительно входят столы, стулья, посуда, казаны и титаны. Доставка, монтаж и демонтаж обсуждаются индивидуально.",
        },
        {
          id: "q3",
          title: "Вы оказываете услуги по монтажу и демонтажу?",
          content: "Да, наши специалисты обеспечивают быстрый и профессиональный монтаж и демонтаж шатров. Это гарантирует безопасность и экономит ваше время.",
        },
        {
          id: "q4",
          title: "Можно ли заказать дополнительное оборудование?",
          content: "Конечно! Мы можем предоставить дополнительное освещение, мебель, посуду и другое необходимое оборудование, чтобы ваше мероприятие было полностью оснащено под ключ.",
        },
        {
          id: "q5",
          title: "Для каких мероприятий подходят ваши шатры?",
          content: "Наши шатры идеально подходят для свадеб, тоев, корпоративов, ярмарок, фестивалей, частных праздников, выставок и любых выездных мероприятий на природе или открытых площадках.",
        },
      ]}
      title="Ответы на Ваши Вопросы"
      description="Найдите ответы на самые популярные вопросы об аренде шатров и организации мероприятий в Актобе."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Оставьте Заявку или Свяжитесь с Нами"
      description="Готовы к идеальному мероприятию? Заполните форму, и наш менеджер свяжется с вами для бесплатной консультации и расчета стоимости."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Ваше имя",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Номер телефона",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email (необязательно)",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Сообщение или детали мероприятия",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/bold-metro-station-chatelet-paris_23-2148232435.jpg"
      imageAlt="Карта расположения офиса Shater Aktobe в Актобе"
      mediaAnimation="opacity"
      mediaPosition="right"
      buttonText="Отправить заявку"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Shater Aktobe"
      columns={[
        {
          title: "Навигация",
          items: [
            {
              label: "Главная",
              href: "#hero",
            },
            {
              label: "Услуги",
              href: "#about",
            },
            {
              label: "Цены",
              href: "#pricing",
            },
            {
              label: "Контакты",
              href: "#contact",
            },
          ],
        },
        {
          title: "Услуги",
          items: [
            {
              label: "Аренда шатров",
              href: "#about",
            },
            {
              label: "Доставка и монтаж",
              href: "#features",
            },
            {
              label: "Оснащение мероприятий",
              href: "#features",
            },
            {
              label: "Организация под ключ",
              href: "#about",
            },
          ],
        },
        {
          title: "Контакты",
          items: [
            {
              label: "WhatsApp: +7 776 774 4515",
              href: "https://wa.me/77767744515",
            },
            {
              label: "Instagram: @shater.aktobe",
              href: "https://instagram.com/shater.aktobe",
            },
            {
              label: "г. Актобе, Казахстан",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Shater Aktobe. Все права защищены."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
