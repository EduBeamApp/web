---
title: प्राकृतिक कंपन
description: "@edubeam/fem के ModalSolver से प्राकृतिक आवृत्तियाँ और मोड आकार: बिंदु द्रव्यमान और सदस्यों के अनुदिश द्रव्यमान, वह कौन-से मोड लौटाता है, और मोड आकार को कैसे पढ़ें और बनाएँ।"
order: 11.5
source: site
---

# प्राकृतिक कंपन {#natural-vibration}

`ModalSolver` संरचना के मुक्त, अवमंदन-रहित कंपन की प्राकृतिक आवृत्तियाँ और मोड आकार ज्ञात करता है, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$। यह `LinearStaticSolver` वाला ही मॉडल लेता है, नोड, सदस्य, सपोर्ट और हिंज, जो उसी तरह बनाए जाते हैं। यह जो जोड़ता है वह द्रव्यमान है, जिसे भार की तरह रखा जाता है। 0.4.0 से उपलब्ध।

## कैंटिलीवर पर द्रव्यमान {#a-mass-on-a-cantilever}

3 m के कैंटिलीवर के सिरे पर 500 kg का द्रव्यमान, एक IPE 300 जिसका अपना कोई द्रव्यमान नहीं:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, अपरूपण-दृढ़
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // फिक्स्ड
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // सिरे पर 500 kg
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Output]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

हाथ से: बीम के आर-पार द्रव्यमान एक स्प्रिंग $k = 3EI/L^3 = 3 \cdot 17{,}548 / 27 = 1950$ kN/m पर टिका है, इसलिए $\omega = \sqrt{k/m} = 62.45$ rad/s और $f = \omega/2\pi = 9.939$ Hz। दूसरा मोड द्रव्यमान को बीम के अनुदिश, $EA/L$ के विरुद्ध, हिलाता है: $\sqrt{EA/(mL)}/2\pi = 138.1$ Hz।

## द्रव्यमान {#masses}

द्रव्यमान पहले लोड केस, `modal.loadCases[0]`, के होते हैं और भारों की तरह रखे जाते हैं:

| Method | इकाई | क्या रखता है |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | बिंदु द्रव्यमान, जो नोड के साथ x और z में समान रूप से चलता है |
| `createBeamMass(member, mass)` | kg/m | सदस्य के अनुदिश समान रूप से फैला द्रव्यमान: उसका अपना द्रव्यमान, या जो वह उठाता है |

हर एक द्रव्यमान लौटाता है, `NodalMass` या `BeamMass`; वे `lc.nodalMassList` और `lc.elementMassList` में रखे जाते हैं, `target` में लेबल और `mass` में मान के साथ, जिसे दोबारा हल करने से पहले आप बदल सकते हैं।

- **सामग्री से कुछ नहीं आता।** सामग्री का घनत्व `d` उपयोग नहीं होता: सदस्य का कोई द्रव्यमान तब तक नहीं होता जब तक आप उसे `createBeamMass` से न दें, अपने द्रव्यमान के लिए $\rho A$।
- **द्रव्यमान की कोई दिशा नहीं होती** और कोई गुरुत्व नहीं है: बिंदु द्रव्यमान x और z में त्वरण का समान प्रतिरोध करता है, और उसका कोई घूर्णी जड़त्व नहीं होता।
- **केवल द्रव्यमान गिने जाते हैं।** लोड केस के बल, तापीय भार और निर्धारित विस्थापन अनदेखे किए जाते हैं, और सपोर्ट अपने DOF को शून्य पर रखते हैं।

`LinearStaticSolver` भी द्रव्यमान स्वीकार करता है और उन्हें अनदेखा करता है, इसलिए एक ही मॉडल दोनों विश्लेषणों के काम आ सकता है; उन्हें केवल `ModalSolver` पढ़ता है।

## मोड {#modes}

`solve()` के बाद `modal.modes` मोडों की सूची देता है, सबसे निचला पहले:

| Member | इकाई | विवरण |
| --- | --- | --- |
| `omega` | rad/s | कोणीय आवृत्ति $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; यंत्र के लिए `Infinity` |
| `shape` | | मोड आकार, `lc.r` की तरह हर समीकरण संख्या के लिए एक मान (सपोर्ट वाले DOF 0) |

आकार को इस तरह स्केल किया जाता है कि $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$ हो, और उसका सबसे बड़ा घटक धनात्मक; उसके परिमाण का और कोई अर्थ नहीं। उसे नोड या सदस्य से पढ़ें:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B नीचे जाता है, 1/√500, और घूमता है

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: सदस्य के अनुदिश 4 बिंदुओं पर आकार, वैश्विक z
```

`getModeDisplacements(mode, dofs)` नोड के विस्थापन उसके अपने अक्षों में देता है, जैसे स्थैतिकी में `getUnknowns`। `computeGlobalModeShape(mode, n)` सदस्य के अनुदिश n + 1 बिंदुओं पर वैश्विक x और z में `{ u, w }` देता है, हिंजों सहित। [@edubeam/plot](/hi/plot/functions#a-standalone-svg-file) `modelFromSolver(modal, { mode: 0 })` से मोड बनाता है।

## कितने मोड {#how-many-modes}

हर उस मुक्त DOF के लिए एक मोड होता है जिस पर द्रव्यमान है। मुक्त नोड पर बिंदु द्रव्यमान दो देता है, उसका x और z; सदस्य का द्रव्यमान उसके सिरों के घूर्णनों को भी द्रव्यमान देता है। बिना द्रव्यमान वाले DOF, जैसे बिंदु द्रव्यमान के नीचे का घूर्णन, का कोई जड़त्व नहीं होता: वे स्थैतिक संघनन (static condensation) से हटा दिए जाते हैं, और `shape` में उनके मान वही हैं जो द्रव्यमान उन पर थोपते हैं। जिस मॉडल में कोई द्रव्यमान नहीं, उसका हल कोई मोड नहीं देता: `modes` `[]` होता है।

## अनुदिश द्रव्यमान वाले सदस्यों को बाँटें {#divide-members-with-mass-along-them}

द्रव्यमान-रहित सदस्य पर बिंदु द्रव्यमान सटीक होता है। सदस्य के अनुदिश फैला द्रव्यमान सदस्य का संगत द्रव्यमान मैट्रिक्स (consistent mass matrix) उपयोग करता है: पहले मोड के लिए बहुत अच्छा, ऊँचे मोडों के लिए, जिनकी तरंगें सदस्य से छोटी हैं, कम से कम। उन्हें वर्णित करने के लिए सदस्य को बाँटें। अपने द्रव्यमान, 42.2 kg/m, वाला 6 m का सरल आलंबित IPE 300:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** अपने द्रव्यमान, 42.2 kg/m, वाला 6 m का सरल आलंबित IPE 300, n सदस्यों में */
const beamModes = (n: number) => {
  const modal = new ModalSolver()
  const { domain } = modal
  domain.createMaterial(1, { e: 210e9, g: 81e9 })
  domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 })
  for (let i = 0; i <= n; i++) {
    const bcs = i === 0 ? [DofID.Dx, DofID.Dz] : i === n ? [DofID.Dz] : []
    domain.createNode(i, [(6 * i) / n, 0, 0], bcs)
  }
  for (let i = 1; i <= n; i++) {
    domain.createBeam2D(i, [i - 1, i], 1, 1)
    modal.loadCases[0].createBeamMass(i, 42.2)
  }
  modal.solve()
  return modal.modes.slice(0, 3).map((mode) => mode.frequency.toFixed(2))
}

console.log(beamModes(1))
console.log(beamModes(3))
console.log(beamModes(12))
```

```text [Output]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

बंकन मोड $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$ हैं: 28.14 Hz और 112.55 Hz, जिनसे बारह सदस्य दिखाए गए हर अंक तक मेल खाते हैं और एक सदस्य 11 % और 27 % से चूकता है। यहाँ तीसरा मोड बंकन का नहीं है: बीम अपनी लंबाई के अनुदिश कंपन करता है, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215.6$ Hz, जैसा रोलर उसे करने देता है।

## जब हल विफल होता है {#when-solving-fails}

जिस यंत्र पर द्रव्यमान है, वह त्रुटि नहीं है: उसकी मुक्त गति एक मोड के रूप में आती है, जिसका `omega` 0 (या उससे ज़रा-सा ऊपर) और `period` `Infinity` होता है। जिस यंत्र में किसी चीज़ पर द्रव्यमान नहीं, उसे संघनित करके हटाया नहीं जा सकता, और `solve()` त्रुटि फेंकता है:

```text
RangeError: The structure is a mechanism where it carries no mass
```

हाथ से हल किया गया सिद्धांत [EduBeam मॉडल को कैसे हल करता है](/hi/elements/analysis#modal-analysis) में है; ऐप का [मोडल विश्लेषण](/hi/essentials/modal-analysis) यही सॉल्वर उपयोग करता है।
