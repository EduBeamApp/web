---
description: "ब्राउज़र में निःशुल्क 2D संरचनात्मक विश्लेषण। बीम, फ्रेम और ट्रस बनाएँ, भार लगाएँ और तुरंत N, V, M आरेख, प्रतिक्रियाएँ और विक्षेप देखें।"
# https://vitepress.dev/reference/default-theme-home-page
layout: home
ads: false

hero:
  name: "EduBeam"
  text: "निःशुल्क ऑनलाइन संरचनात्मक विश्लेषण"
  tagline: बीम, फ्रेम या ट्रस बनाएँ, भार लगाएँ और संपादन करते हुए आरेखों को साथ-साथ बदलते देखें। पूरे FEM परिणाम आपके ब्राउज़र में – न इंस्टॉल, न खाता, न कोई शुल्क।
  image:
    src: /screenshots/hi/hero.webp
    alt: हल किए गए फ्रेम के साथ EduBeam ऐप
  actions:
    - theme: brand
      text: ऐप खोलें
      link: https://run.edubeam.app/?lang=hi
    - theme: alt
      text: मार्गदर्शिका पढ़ें
      link: /hi/guide/introduction
    - theme: alt
      text: उदाहरण देखें
      link: /hi/examples/

features:
  - icon: ⚡
    title: बनाते ही परिणाम
    details: हल करने का कोई अलग बटन नहीं है। नोड खींचें, हिंज टिक करें या भार बदलें – N, V, M, प्रतिक्रियाएँ और विरूपित आकार उसी क्षण बदल जाते हैं।
    link: /hi/essentials/results
    linkText: परिणाम और आरेख
  - icon: 🧑‍🏫
    title: शिक्षण के लिए बना
    details: निर्देशित पहले कदम, पॉइंटर ले जाते ही दिखने वाले मान, ऐसा सॉल्वर जो बताता है कि संरचना यंत्र क्यों है, और साझा लिंक जिन्हें आप व्याख्यान नोट्स में रख सकते हैं।
    link: /hi/guide/teaching
    linkText: EduBeam के साथ पढ़ाना
  - icon: 🌍
    title: आपकी भाषा, आपकी इकाइयाँ
    details: इंटरफ़ेस की 22 भाषाएँ, SI या US customary इकाइयाँ, और नीचे की ओर z या पाठ्यपुस्तक वाले ऊपर की ओर y अक्ष का विकल्प।
    link: /hi/essentials/units-settings
    linkText: इकाइयाँ और सेटिंग्स
  - icon: 🔗
    title: साझा करें, निर्यात करें, एम्बेड करें
    details: पूरा मॉडल एक लिंक के रूप में भेजें, उसे फ़ाइल में सहेजें, चित्र को PNG या SVG में और परिणाम तालिकाओं को CSV में निर्यात करें।
    link: /hi/essentials/import-export
    linkText: फ़ाइलें, लिंक और निर्यात
---

## यहाँ से शुरू करें {#start-here}

::div{.start-grid}

**EduBeam में नए हैं?** [10 मिनट की त्वरित शुरुआत](/hi/guide/quick-start) से शुरू करें। आप कदम-दर-कदम एक सरल आलंबित बीम (simply supported beam) का मॉडल बनाते हैं और हर परिणाम को हाथ से जाँचते हैं।

**पता है कि क्या बनाना है?** सीधे किसी [ट्यूटोरियल](/hi/tutorials/three-hinged-frame) पर जाएँ या कोई तैयार [उदाहरण](/hi/examples/) खोलकर उसे बदलें।

**कोई पाठ्यक्रम पढ़ाते हैं?** [EduBeam के साथ पढ़ाना](/hi/guide/teaching) देखें: असाइनमेंट के लिए साझा लिंक, स्लाइडों में एम्बेड करने लायक व्यूअर, और अभ्यास।

::

::div{.shots}

![एक ट्रस: अक्षीय बल, तनाव धनात्मक।](/screenshots/hi/tut-truss.webp)

![यंत्र (mechanism) स्पष्ट दिखता है: EduBeam बताता है कि संरचना हल क्यों नहीं हो सकती।](/screenshots/hi/ui-mechanism.webp)

::

## आप क्या मॉडल कर सकते हैं {#what-you-can-model}

- समतल में **बीम, फ्रेम और ट्रस**: सतत बीम, पोर्टल फ्रेम, त्रि-हिंज मेहराब, पिन जोड़ों वाले ट्रस।
- **कोई भी सपोर्ट**: पिन, रोलर, फिक्स्ड, स्लाइडर, झुके सपोर्ट, और सपोर्ट का धँसाव (support settlement)।
- **भार**: बिंदु बल और आघूर्ण, समान और समलम्बी रेखीय भार, अवयव पर कहीं भी बिंदु भार, और तापमान।
- **कोई भी अनुप्रस्थ काट**: लाइब्रेरी से (IPE, HEA, AISC W, HSS, आयत, ट्यूब) या बहुभुज के रूप में बनाया हुआ; उसके गुणधर्म EduBeam स्वयं परिकलित करता है।

अधिक जानकारी [परिचय](/hi/guide/introduction) में है।

::elementarium-promo
::
