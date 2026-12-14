// Service (condition / treatment) pages. One entry per page at /services/[slug].
// Section ids become the "On this page" links.

export type ServiceSection = {
  id: string;
  title: string;
  paragraphs?: string[]; // may contain links written as [label](href)
  alert?: string[]; // red "urgent" box shown after the paragraphs, e.g. when to call 911
  sources?: { label: string; href: string }[]; // small "Sources" line at the end of the section
  cta?: boolean; // "Request an Appointment" + phone buttons after the paragraphs
  intro?: string; // shown above `factors` / `bullets`
  bullets?: string[]; // simple bulleted list shown after `intro`
  afterBullets?: string[]; // paragraphs shown after `bullets` / `subsections`; may contain [label](href) links
  // Titled sub-topics (h3), each with its own text and optional source link
  subsections?: { title: string; text: string; source?: { label: string; href: string } }[];
  subsectionGrid?: boolean; // show `subsections` side by side (two columns) instead of stacked
  factors?: { icon: string; term: string; text: string }[]; // icons: see Icons map in ServiceRiskFactors.tsx
  callout?: string; // call-to-action box at the end of the section
  // Photo tiles shown after `intro`. `image` is optional (gradient tile when missing), e.g. "/servicesimg/sports/golf.jpg"
  tiles?: { name: string; image?: string }[];
};

export type Service = {
  slug: string;
  name: string;
  aliases?: string[]; // other names used in treatment lists / cards that should link to this page
  heading?: string; // page H1 when it should differ from `name` (name stays in breadcrumbs and links)
  intro?: string | string[]; // paragraph(s) in the banner, shown with appointment + phone buttons
  specialty: string; // must match a name in content/home.ts specialties
  tagline: string;
  summary: string;
  seo: { title: string; description: string };
  heroImage?: string; // optional banner photo, e.g. "/services/plantar-fasciitis.jpg"
  heroImageAlt?: string; // alt text for heroImage; leave out for a decorative image
  facts: { label: string; value: string }[];
  sidebar: { title: string; text: string }; // appointment card next to the article
  sections: ServiceSection[]; // "Overview" tab
  treatmentOptions?: { intro?: string; items: string[] }; // "Treatment Options" tab, hidden until filled in
  faqs?: { question: string; answer: string }[];
  citation?: string;
  providerSlug: string; // listed first under "Find a Doctor"
  showOffices?: boolean; // "Choose an office near you" block; off by default, set true per service as confirmed
  comingSoon?: boolean; // shows a "Coming soon" body instead of the article; remove once content is added
};

export const services: Service[] = [
  {
    slug: "plantar-fasciitis",
    name: "Plantar Fasciitis",
    specialty: "Podiatry",
    tagline: "Heel pain treatment in St. Augustine",
    summary:
      "One of the most common causes of heel pain. We diagnose and treat the inflammation behind it so you can take your first steps each morning without pain.",
    seo: {
      title: "Plantar Fasciitis Treatment in St. Augustine",
      description:
        "Stabbing heel pain with your first steps in the morning? Plantar fasciitis is one of the most common causes of heel pain in St. Augustine. Call today to evaluate your heel pain.",
    },
    facts: [
      { label: "Main symptom", value: "Stabbing heel pain with first steps" },
      { label: "Most common age", value: "40 to 60" },
      { label: "Higher risk", value: "Runners & people on their feet" },
    ],
    sidebar: {
      title: "Struggling with heel pain?",
      text: "Our podiatry team can find the cause and build a treatment plan around you.",
    },
    sections: [
      {
        id: "about-condition",
        title: "Overview",
        paragraphs: [
          "Plantar fasciitis (PLAN-tur fas-e-I-tis) is one of the most common causes of heel pain in St. Augustine. It involves inflammation of a thick band of tissue that runs across the bottom of your foot and connects your heel bone to your toes (plantar fascia).",
          "Plantar fasciitis commonly causes stabbing pain that usually occurs with your first steps in the morning. As you get up and move, the pain normally decreases, but it might return after long periods of standing or when you stand up after sitting.",
          "Plantar fasciitis is more common in runners. People who are overweight and those who wear shoes with inadequate support also have an increased risk of plantar fasciitis.",
        ],
        callout: "Call today to evaluate your heel pain.",
      },
      {
        id: "symptoms",
        title: "Symptoms",
        paragraphs: [
          "Plantar fasciitis typically causes a stabbing pain in the bottom of your foot near the heel. The pain is usually the worst with the first few steps after awakening, although it can also be triggered by long periods of standing or when you get up after sitting. The pain is usually worse after exercise, not during it.",
        ],
      },
      {
        id: "causes",
        title: "Causes",
        paragraphs: [
          "Your plantar fascia is in the shape of a bowstring, supporting the arch of your foot and absorbing shock when you walk. If tension and stress on this bowstring become too great, small tears can occur in the fascia. Repeated stretching and tearing can irritate or inflame the fascia, although the cause remains unclear in many cases of plantar fasciitis.",
        ],
      },
      {
        id: "risk-factors",
        title: "Risk factors",
        intro:
          "Even though plantar fasciitis can develop without an obvious cause, some factors can increase your risk of developing this condition. They include:",
        factors: [
          {
            icon: "age",
            term: "Age",
            text: "Plantar fasciitis is most common between the ages of 40 and 60.",
          },
          {
            icon: "exercise",
            term: "Certain types of exercise",
            text: "Activities that place a lot of stress on your heel and attached tissue, such as long-distance running, ballet dancing and aerobic dance, can contribute to the onset of plantar fasciitis.",
          },
          {
            icon: "foot",
            term: "Foot mechanics",
            text: "Flat feet, a high arch or even an abnormal pattern of walking can affect the way weight is distributed when you're standing and can put added stress on the plantar fascia.",
          },
          {
            icon: "weight",
            term: "Obesity",
            text: "Excess pounds put extra stress on your plantar fascia.",
          },
          {
            icon: "work",
            term: "Occupations that keep you on your feet",
            text: "Factory workers, teachers and others who spend most of their work hours walking or standing on hard surfaces can damage the plantar fascia.",
          },
        ],
      },
      {
        id: "complications",
        title: "Complications",
        paragraphs: [
          "Ignoring plantar fasciitis may result in chronic heel pain that hinders your regular activities. Changing the way you walk as a way to relieve plantar fasciitis pain might lead to foot, knee, hip or back problems.",
        ],
        callout:
          "For more info and help with heel pain and plantar fasciitis in St. Augustine, call today.",
      },
    ],
    // TODO: add treatmentOptions once the client supplies them
    faqs: [
      {
        question: "What are the symptoms of plantar fasciitis?",
        answer:
          "Plantar fasciitis typically causes a stabbing pain in the bottom of your foot near the heel. The pain is usually the worst with the first few steps after awakening, although it can also be triggered by long periods of standing or when you get up after sitting. The pain is usually worse after exercise, not during it.",
      },
      {
        question: "What causes plantar fasciitis?",
        answer:
          "Your plantar fascia supports the arch of your foot and absorbs shock when you walk. If tension and stress on it become too great, small tears can occur in the fascia. Repeated stretching and tearing can irritate or inflame the fascia, although the cause remains unclear in many cases.",
      },
      {
        question: "Who is most at risk?",
        answer:
          "Plantar fasciitis is most common between the ages of 40 and 60, and in runners. People who are overweight, who wear shoes with inadequate support, who have flat feet or a high arch, or who spend most of their day standing on hard surfaces also have an increased risk.",
      },
      {
        question: "What happens if plantar fasciitis is left untreated?",
        answer:
          "Ignoring plantar fasciitis may result in chronic heel pain that hinders your regular activities. Changing the way you walk to relieve the pain might lead to foot, knee, hip or back problems.",
      },
    ],
    citation: "Mayo Clinic – Plantar Fasciitis",
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "achilles-tendonitis",
    name: "Achilles Tendonitis",
    specialty: "Podiatry",
    tagline: "Achilles tendonitis treatment in St. Augustine",
    summary:
      "An overuse injury of the tendon that connects your calf muscles to your heel bone. We diagnose it early and treat it so you can get back to walking, running and playing.",
    seo: {
      title: "Achilles Tendonitis Treatment in St. Augustine",
      description:
        "Pain at the back of the leg or above the heel? Achilles tendonitis is common in runners and weekend athletes. Call our St. Augustine podiatry team to schedule an evaluation.",
    },
    heroImage: "/servicesimg/Achilles%20tendon%20inflammation%20illustration.png",
    facts: [
      { label: "Main symptom", value: "Aching at the back of the leg or above the heel" },
      { label: "Most common in", value: "Runners & weekend athletes" },
      { label: "Higher risk", value: "Men, and with increasing age" },
    ],
    sidebar: {
      title: "Pain in the back of your heel?",
      text: "Our podiatry team can find the cause and build a treatment plan around you.",
    },
    sections: [
      {
        id: "about-condition",
        title: "Overview",
        paragraphs: [
          "Achilles tendonitis (uh-KILL-eez) is an overuse injury of the Achilles tendon, the band of tissue that connects calf muscles at the back of the lower leg to your heel bone.",
          "Achilles tendonitis most commonly occurs in runners who have suddenly increased the intensity or duration of their runs. It's also common in middle-aged people who play sports, such as tennis or basketball, only on the weekends.",
          "Most cases of Achilles tendonitis can be treated with relatively simple, at-home care under your doctor's supervision. Self-care strategies are usually necessary to prevent recurring episodes. More-serious cases of Achilles tendonitis can lead to tendon tears (ruptures) that may require surgical repair.",
        ],
      },
      {
        id: "symptoms",
        title: "Symptoms",
        paragraphs: [
          "The pain associated with Achilles tendonitis typically begins as a mild ache in the back of the leg or above the heel after running or other sports activity. Episodes of more-severe pain may occur after prolonged running, stair climbing or sprinting.",
          "You might also experience tenderness or stiffness, especially in the morning, which usually improves with mild activity.",
        ],
      },
      {
        id: "when-to-see-a-doctor",
        title: "When to see a doctor",
        paragraphs: [
          "If you experience persistent pain around the Achilles tendon, call your doctor. Seek immediate medical attention if the pain or disability is severe. You may have a torn (ruptured) Achilles tendon. This tendon is used when you walk, run, jump or push up on your toes.",
        ],
        callout: "Looking for help with Achilles tendonitis in St. Augustine? Call today.",
      },
      {
        id: "causes",
        title: "Causes",
        paragraphs: [
          "Achilles tendonitis is caused by repetitive or intense strain on the Achilles tendon, the band of tissue that connects your calf muscles to your heel bone. This tendon is used when you walk, run, jump or push up on your toes.",
          "The structure of the Achilles tendon weakens with age, which can make it more susceptible to injury, particularly in people who participate in sports only on the weekends or who have suddenly increased the intensity of their training programs.",
        ],
      },
      {
        id: "risk-factors",
        title: "Risk factors",
        intro: "A number of factors may increase your risk of Achilles tendonitis, including:",
        factors: [
          {
            icon: "sex",
            term: "Your sex",
            text: "Achilles tendonitis occurs most commonly in men.",
          },
          {
            icon: "age",
            term: "Age",
            text: "Achilles tendonitis is more common as you age.",
          },
          {
            icon: "foot",
            term: "Physical problems",
            text: "A naturally flat arch in your foot can put more strain on the Achilles tendon. Obesity and tight calf muscles also can increase tendon strain.",
          },
          {
            icon: "exercise",
            term: "Training choices",
            text: "Running in worn-out shoes can increase your risk of Achilles tendonitis. Tendon pain occurs more frequently in cold weather than in warm weather, and running on hilly terrain also can predispose you to Achilles injury.",
          },
          {
            icon: "medical",
            term: "Medical conditions",
            text: "People who have psoriasis or high blood pressure are at higher risk of developing Achilles tendonitis.",
          },
          {
            icon: "meds",
            term: "Medications",
            text: "Certain types of antibiotics, called fluoroquinolones, have been associated with higher rates of Achilles tendonitis.",
          },
        ],
      },
      {
        id: "complications",
        title: "Complications",
        paragraphs: [
          "Achilles tendonitis can weaken the tendon, making it more vulnerable to a tear (rupture), a painful injury that usually requires surgical repair.",
        ],
      },
      {
        id: "prevention",
        title: "Prevention",
        intro:
          "While it may not be possible to prevent Achilles tendonitis, you can take measures to reduce your risk:",
        factors: [
          {
            icon: "exercise",
            term: "Increase your activity level gradually",
            text: "If you're just beginning an exercise regimen, start slowly and gradually increase the duration and intensity of the training.",
          },
          {
            icon: "rest",
            term: "Take it easy",
            text: "Avoid activities that place excessive stress on your tendons, such as hill running. If you participate in a strenuous activity, warm up first by exercising at a slower pace. If you notice pain during a particular exercise, stop and rest.",
          },
          {
            icon: "foot",
            term: "Choose your shoes carefully",
            text: "The shoes you wear while exercising should provide adequate cushioning for your heel and should have a firm arch support to help reduce the tension in the Achilles tendon. Replace your worn-out shoes. If your shoes are in good condition but don't support your feet, try arch supports in both shoes.",
          },
          {
            icon: "strength",
            term: "Stretch daily",
            text: "Take the time to stretch your calf muscles and Achilles tendon in the morning, before exercise and after exercise to maintain flexibility. This is especially important to avoid a recurrence of Achilles tendonitis.",
          },
          {
            icon: "strength",
            term: "Strengthen your calf muscles",
            text: "Strong calf muscles enable the calf and Achilles tendon to better handle the stresses they encounter with activity and exercise.",
          },
          {
            icon: "exercise",
            term: "Cross-train",
            text: "Alternate high-impact activities, such as running and jumping, with low-impact activities, such as cycling and swimming.",
          },
        ],
      },
    ],
    treatmentOptions: {
      intro:
        "There are many treatment options that help heal an inflamed Achilles tendon. When treating the tendon it is imperative to determine the severity of injury and possible tear prior to beginning treatment. Your physician may require MRI, and or ultrasound imaging in office to determine the severity of the injury to the tendon. Once severity has been established your physician will discuss with you some of the following options.",
      items: [
        "Conservative stretching therapy",
        "R.I.C.E method (Rest, Ice, Compression, Elevation)",
        "Immobilizing Ambulating Boot or Cam Walker",
        "Anti Inflammatory Injection (This treatment is limited depending on the tendon tear severity due to increased risk of further tear associated with overuse of steroid injection)",
        "Tenolysis of the Achilles tendon",
        "Surgical Resection of the Achilles tendon (This is a last resort for most physicians however can be the most effective in treating major tears of the tendon)",
      ],
    },
    citation: "Mayo Clinic – Achilles Tendonitis",
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "mortons-neuroma",
    name: "Mortons Neuroma",
    specialty: "Podiatry",
    tagline: "Morton's neuroma treatment in St. Augustine",
    summary:
      "A thickening of the nerve between the toes that causes burning, tingling and the feeling of a pebble in your shoe. Early diagnosis often means you can avoid surgery.",
    seo: {
      title: "Morton's Neuroma Treatment in St. Augustine",
      description:
        "Tingling, burning or pain in the ball of your foot? Morton's neuroma is a thickening of nerve tissue between the toes. Call our St. Augustine podiatry team for diagnosis and treatment.",
    },
    heroImage: "/servicesimg/Mortons-Neuroma-stock.jpeg",
    facts: [
      { label: "Main symptom", value: "Burning, tingling or pain in the ball of the foot" },
      { label: "Location", value: "Between the third and fourth toes" },
      { label: "Higher risk", value: "Tight shoes, high heels & foot deformities" },
    ],
    sidebar: {
      title: "Pain in the ball of your foot?",
      text: "Our podiatry team can diagnose a neuroma early and build a treatment plan around you.",
    },
    sections: [
      {
        id: "about-condition",
        title: "What Is a Neuroma?",
        paragraphs: [
          "A neuroma is a thickening of nerve tissue that may develop in various parts of the body. The most common neuroma in the foot is a Morton's neuroma, which occurs between the third and fourth toes. It is sometimes referred to as an intermetatarsal neuroma. Intermetatarsal describes its location in the ball of the foot between the metatarsal bones. Neuromas may also occur in other locations in the foot.",
          "The thickening of the nerve that defines a neuroma is the result of compression and irritation of the nerve. This compression creates enlargement of the nerve, causing the symptoms of Morton's neuroma and eventually leading to permanent nerve damage.",
        ],
        callout: "Looking for neuroma treatment in St. Augustine? We can help.",
      },
      {
        id: "causes",
        title: "Causes of Morton's Neuroma",
        paragraphs: [
          "Anything that causes compression or irritation of the nerve can lead to the development of a neuroma. One of the most common offenders is wearing shoes that have a tapered toe box or high-heeled shoes that cause the toes to be forced into the toe box. People with certain foot deformities (bunions, hammertoes, flatfeet or more flexible feet) are at higher risk for developing a neuroma. Other potential causes are activities that involve repetitive irritation to the ball of the foot, such as running or court sports. An injury or other type of trauma to the area may also lead to a neuroma.",
        ],
      },
      {
        id: "symptoms",
        title: "Symptoms of Morton's Neuroma",
        intro:
          "If you have a Morton's neuroma, you may have one or more of these symptoms where the nerve damage is occurring:",
        bullets: [
          "Tingling, burning or numbness",
          "Pain",
          "A feeling that something is inside the ball of the foot",
          "A feeling that there is something in the shoe or a sock is bunched up",
        ],
      },
      {
        id: "progression",
        title: "Progression of Symptoms",
        intro: "The progression of a Morton's neuroma often follows this pattern:",
        bullets: [
          "The symptoms begin gradually. At first, they occur only occasionally when wearing narrow-toed shoes or performing certain aggravating activities.",
          "The symptoms may go away temporarily by removing the shoe, massaging the foot or avoiding aggravating shoes or activities.",
          "Over time, the symptoms progressively worsen and may persist for several days or weeks.",
          "The symptoms become more intense as the neuroma enlarges and the temporary changes in the nerve become permanent.",
        ],
      },
      {
        id: "diagnosis",
        title: "Diagnosis of Morton's Neuroma",
        paragraphs: [
          "To arrive at a diagnosis, the foot and ankle surgeon will obtain a thorough history of your symptoms and examine your foot. During the physical examination, the doctor attempts to reproduce your symptoms by manipulating your foot. Other tests or imaging studies may be performed.",
          "The best time to see your foot and ankle surgeon is early in the development of symptoms. Early diagnosis of a Morton's neuroma greatly lessens the need for more invasive treatments and may help you avoid surgery.",
        ],
      },
    ],
    treatmentOptions: {
      intro:
        "In developing a treatment plan, Dr. Rodriguez will first determine how long you have had the neuroma and will evaluate its stage of development. Treatment approaches vary according to the severity of the problem. For mild to moderate neuromas, treatment options may include:",
      items: [
        "Padding. Padding techniques provide support for the metatarsal arch, thereby lessening the pressure on the nerve and decreasing the compression when walking.",
        "Icing. Placing an icepack on the affected area helps reduce swelling.",
        "Orthotic devices. Custom orthotic devices provided by your foot and ankle surgeon provide the support needed to reduce pressure and compression on the nerve.",
        "Activity modifications. Activities that put repetitive pressure on the neuroma should be avoided until the condition improves.",
        "Shoe modifications. Wear shoes with a wide toe box and avoid narrow-toed shoes or shoes with high heels.",
        "Medications. Oral nonsteroidal anti-inflammatory drugs (NSAIDs), such as ibuprofen, may be recommended to reduce pain and inflammation.",
        "Injection therapy. Treatment may include injections of cortisone, local anesthetics or other agents.",
      ],
    },
    citation: "American College of Foot & Ankle Physicians",
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "minimally-invasive-surgery",
    name: "Minimally Invasive Surgery (MIS)",
    aliases: ["Minimally Invasive Surgery", "MIS (Minimally Invasive Surgery)"],
    heading: "Minimally Invasive Foot Surgery in St. Augustine, FL",
    intro:
      "Is a painful bunion making it hard to find comfortable shoes? Does foot pain keep you from walking as far as you used to? At All About Your Health, a podiatry evaluation can help you understand what’s causing your pain and whether a minimally invasive procedure may be appropriate for you.",
    specialty: "Podiatry",
    tagline: "Surgical evaluation for painful foot conditions",
    summary:
      "Learn whether minimally invasive foot surgery may be an option for persistent foot pain or a painful bunion.",
    seo: {
      title: "Minimally Invasive Foot Surgery in St. Augustine, FL",
      description:
        "Explore minimally invasive foot surgery in St. Augustine, FL. Request a podiatry evaluation for painful bunions or persistent foot pain.",
    },
    heroImage: "/servicesimg/shutterstock_1954781626-2048x1365.jpg",
    facts: [],
    sidebar: {
      title: "Living with foot pain?",
      text: "A podiatry evaluation can help you understand your options, surgical and nonsurgical.",
    },
    sections: [
      {
        id: "what-is-mis",
        title: "What is minimally invasive foot surgery?",
        paragraphs: [
          "Minimally invasive surgery, often called MIS, uses small incisions and specialized instruments. For some bunion corrections, the surgeon uses X-ray guidance to reposition the bones through these incisions. The most appropriate procedure depends on the shape and alignment of your foot, your symptoms, and your overall health.",
        ],
        sources: [
          {
            label: "FootCareMD",
            href: "https://www.footcaremd.org/foot-and-ankle-treatments/toes/minimally-invasive-bunion-surgery",
          },
        ],
      },
      {
        id: "when-to-schedule",
        title: "When should you schedule a podiatry evaluation?",
        paragraphs: [
          "An evaluation is a good first step if a painful bump at the base of your big toe rubs against your shoes, if foot pain limits walking or standing, or if wider shoes and padding provide too little relief. For a painful bunion, surgery may be considered when symptoms continue to interfere with daily activities despite nonsurgical care.",
        ],
        sources: [
          { label: "FootCareMD", href: "https://www.footcaremd.org/foot-and-ankle-conditions/toes/bunions" },
        ],
      },
      {
        id: "consultation",
        title: "What to expect at your consultation",
        paragraphs: [
          "Your podiatrist will ask where it hurts, which activities make it worse, and what you’ve already tried. For a suspected bunion, the evaluation may include standing X-rays to assess bone and joint alignment. If surgery is an option, ask which procedure fits your condition, what risks apply to you, and how recovery could affect work, driving, and daily activities.",
        ],
        sources: [
          {
            label: "FootCareMD",
            href: "https://www.footcaremd.org/foot-and-ankle-treatments/toes/minimally-invasive-bunion-surgery",
          },
        ],
      },
      {
        id: "recovery",
        title: "What is recovery like?",
        paragraphs: [
          "Recovery depends on the procedure and how you heal. After some minimally invasive bunion procedures, you may be able to walk in a protective surgical shoe if your surgeon clears you to do so. Swelling can last for months, and returning to regular shoes can take time. Ask when you can safely put weight on your foot and resume your usual activities.",
        ],
        sources: [
          {
            label: "FootCareMD",
            href: "https://www.footcaremd.org/foot-and-ankle-treatments/toes/minimally-invasive-bunion-surgery",
          },
        ],
      },
      {
        id: "risks",
        title: "Are there risks with minimally invasive bunion surgery?",
        paragraphs: [
          "Possible risks include infection, nerve irritation, delayed or incomplete bone healing, and the bunion returning. Your surgeon can explain how these risks apply to the procedure you’re considering.",
        ],
        sources: [
          {
            label: "FootCareMD",
            href: "https://www.footcaremd.org/foot-and-ankle-treatments/toes/minimally-invasive-bunion-surgery",
          },
        ],
      },
      {
        id: "request-consultation",
        title: "Request a foot surgery consultation in St. Augustine",
        paragraphs: [
          "If foot pain is limiting what you do each day, schedule a podiatry evaluation at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "wound-care",
    name: "Wound Care",
    specialty: "Wound Care",
    tagline: "Wound care in St. Augustine",
    summary:
      "Diabetic foot ulcers and venous leg ulcers are common and potentially serious. Early, expert wound care prevents infection and helps you heal.",
    seo: {
      title: "Wound Care in St. Augustine",
      description:
        "Looking for wound care in St. Augustine? Call our office to schedule an evaluation of your diabetic foot ulcer or venous leg ulcer with a certified wound specialist.",
    },
    heroImage: "/servicesimg/woundcare-stock.jpeg",
    facts: [
      { label: "Conditions treated", value: "Diabetic foot ulcers & venous leg ulcers" },
      { label: "Diabetic patients affected", value: "Around 15% develop a foot ulcer" },
      { label: "Key to healing", value: "Early detection and intervention" },
    ],
    sidebar: {
      title: "Have an acute wound or ulcer?",
      text: "Consult a certified wound specialist. Call our office to schedule an evaluation.",
    },
    sections: [
      {
        id: "about-condition",
        title: "Introduction",
        paragraphs: [
          "Diabetic foot ulcers and venous leg ulcers are common and potentially serious complications. Understanding proper wound care is crucial to prevent severe complications effectively. For wound care in St. Augustine, always consult a certified wound specialist should you have an acute wound or ulcer.",
        ],
      },
      {
        id: "diabetic-foot-ulcers",
        title: "Understanding Diabetic Foot Ulcers",
        paragraphs: [
          "Diabetic foot ulcers are open sores that occur in individuals with diabetes. They primarily develop due to nerve damage and poor circulation. Statistics reveal that around 15% of diabetic patients will develop foot ulcers at some point. Early detection and intervention are crucial to prevent severe complications such as infections and amputations.",
        ],
      },
      {
        id: "venous-leg-ulcers",
        title: "Venous Leg Ulcers: Causes and Characteristics",
        paragraphs: [
          "Venous leg ulcers are open sores that occur due to poor blood circulation in the legs. They affect a significant portion of individuals, especially those with a history of venous insufficiency or deep vein thrombosis. Recognizing symptoms and understanding the underlying causes are essential for proper treatment and prevention of recurrence.",
        ],
      },
      {
        id: "prevention",
        title: "Prevention and Long-Term Management",
        paragraphs: [
          "Preventing recurrence and complications involves lifestyle changes, regular wound monitoring, and adherence to proper foot care. Long-term management aims to minimize the risk of ulcer development and maintain overall foot health.",
        ],
      },
      {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
          "Comprehensive wound care is indispensable for managing diabetic foot ulcers and venous leg ulcers. Early intervention, appropriate treatment strategies, and ongoing management are vital to prevent complications and ensure better outcomes for individuals with these conditions.",
        ],
        callout:
          "Looking for wound care in St. Augustine? Call our office today to schedule an evaluation of your diabetic foot ulcer or venous leg ulcer.",
      },
    ],
    treatmentOptions: {
      intro:
        "Effective wound care strategies are essential for managing both diabetic foot ulcers and venous leg ulcers. These strategies include:",
      items: [
        "Regular wound cleaning.",
        "Appropriate dressings.",
        "Debridement of dead tissue.",
        "Offloading devices.",
        "Patient education. Learning self-care practices plays a pivotal role in the healing process.",
      ],
    },
    faqs: [
      {
        question: "What are diabetic foot ulcers?",
        answer:
          "Diabetic foot ulcers are open sores that occur in individuals with diabetes. They primarily develop due to nerve damage and poor circulation. Around 15% of diabetic patients will develop a foot ulcer at some point.",
      },
      {
        question: "What causes venous leg ulcers?",
        answer:
          "Venous leg ulcers are open sores that occur due to poor blood circulation in the legs. They are especially common in people with a history of venous insufficiency or deep vein thrombosis.",
      },
      {
        question: "Why is early treatment important?",
        answer:
          "Early detection and intervention help prevent severe complications such as infections and amputations.",
      },
      {
        question: "How can I prevent ulcers from coming back?",
        answer:
          "Prevention involves lifestyle changes, regular wound monitoring, and adherence to proper foot care.",
      },
    ],
    citation:
      "American Diabetes Association, National Institute of Diabetes and Digestive and Kidney Diseases, National Institute for Health and Care Excellence, Journal of Vascular Surgery, Wound Repair and Regeneration Journal, Cochrane Database of Systematic Reviews, Journal of Wound Care, International Wound Journal",
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "vein-vascular-care",
    name: "Vein & Vascular Care",
    specialty: "Podiatry",
    tagline: "Vein and vascular care in St. Augustine",
    summary:
      "Evaluation for recurring ankle swelling, aching legs, and circulation concerns affecting the feet and lower legs.",
    seo: {
      title: "Vein & Vascular Care in St. Augustine, FL",
      description:
        "Get recurring ankle swelling, aching legs, walking cramps, or poor foot circulation evaluated at All About Your Health in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Clinical IV Catheter Insertion.webp",
    facts: [],
    sidebar: {
      title: "Questions about vein health?",
      text: "Our team can evaluate your symptoms and build a treatment plan around you.",
    },
    sections: [
      {
        id: "symptoms",
        title: "Symptoms worth getting checked",
        paragraphs: [
          "Veins carry blood back to the heart. When blood pools in the leg veins, it can contribute to swelling, heaviness, or aching. Arteries carry blood to your legs and feet. Reduced blood flow through the arteries can cause calf cramps during walking or make a foot wound harder to heal. Several conditions can cause similar symptoms, so an exam can help guide the next step.",
        ],
        sources: [
          { label: "NHLBI", href: "https://www.nhlbi.nih.gov/health/peripheral-artery-disease/symptoms" },
        ],
      },
      {
        id: "evaluation",
        title: "What to expect at your evaluation",
        paragraphs: [
          "Your provider will ask when your symptoms started and what makes them better or worse. They may check your skin, swelling, foot pulses, and any wounds. Depending on the findings, your provider may discuss foot care, wound care, additional testing, or evaluation by a vascular specialist.",
          "If you have diabetes and notice a new blister, cut, or sore on your foot, contact a healthcare provider promptly, even if it doesn’t hurt.",
          "If you already have an open or slow-healing wound, learn more about our [Wound Care services](/services/wound-care).",
        ],
        sources: [
          { label: "NHLBI", href: "https://www.nhlbi.nih.gov/health/peripheral-artery-disease/diagnosis" },
          { label: "CDC", href: "https://www.cdc.gov/diabetes/about/about-diabetes-and-your-feet.html" },
        ],
      },
      {
        id: "urgent-care",
        title: "When to seek urgent care",
        alert: [
          "Seek urgent medical care for sudden, unexplained swelling in one leg, especially if it comes with calf pain, warmth, or skin discoloration. Call 911 for sudden shortness of breath or chest pain.",
          "Call 911 if your foot suddenly becomes cold, pale or blue, or loses feeling.",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/blood-clots/about/" },
          { label: "NHLBI", href: "https://www.nhlbi.nih.gov/health/peripheral-artery-disease/living-with" },
        ],
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "neuropathy",
    name: "Neuropathy",
    heading: "Neuropathy Care in St. Augustine, FL",
    intro:
      "Do your feet burn at night, tingle when you walk, or feel numb inside your shoes? At All About Your Health, a podiatry evaluation can help you understand what may be causing these symptoms and how to protect your feet if you’re losing sensation.",
    specialty: "Podiatry",
    tagline: "Evaluation for numbness, tingling, and burning in the feet",
    summary:
      "Podiatry evaluation for burning, tingling, numb feet, and diabetes-related loss of sensation.",
    seo: {
      title: "Neuropathy Care in St. Augustine, FL",
      description:
        "Get burning, tingling, or numb feet evaluated at All About Your Health. Request a neuropathy care appointment in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Neuropathy.jpg",
    facts: [],
    sidebar: {
      title: "Numbness or tingling in your feet?",
      text: "Our team can evaluate your symptoms and build a treatment plan around you.",
    },
    sections: [
      {
        id: "what-is-neuropathy",
        title: "What is peripheral neuropathy?",
        paragraphs: [
          "Peripheral neuropathy happens when nerves outside the brain and spinal cord are damaged or affected. In the feet, it can cause burning pain, pins and needles, or reduced feeling. Diabetes is a common cause. Other possible causes include vitamin B12 deficiency, certain medications, and nerve compression. Finding the cause helps guide care.",
        ],
        sources: [
          {
            label: "NINDS",
            href: "https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy",
          },
        ],
      },
      {
        id: "symptoms",
        title: "Symptoms worth getting checked",
        bullets: [
          "Burning or sharp pain in your toes or feet, especially at night",
          "Tingling or a pins-and-needles feeling that keeps coming back",
          "Numbness or difficulty feeling heat, cold, or pressure",
          "Pain from light touch, such as a bedsheet brushing your toes",
          "Feeling less steady when standing or walking",
        ],
        afterBullets: [
          "Reduced sensation can make a blister, cut, or sore easy to miss. A foot exam can help identify loss of protective sensation and areas that may be vulnerable to injury.",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html" },
        ],
      },
      {
        id: "podiatry-visit",
        title: "What to expect at your podiatry visit",
        paragraphs: [
          "Your podiatrist will ask when your symptoms began, whether they affect one or both feet, and how they affect walking or sleep. The exam may include checking your skin and foot pulses and testing how well you feel light pressure or vibration. Depending on the findings, your provider may discuss footwear, daily foot checks, or further evaluation with your primary care team.",
        ],
        sources: [
          {
            label: "NIDDK",
            href: "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy",
          },
        ],
      },
      {
        id: "protect-your-feet",
        title: "How to protect your feet if you have diabetes",
        paragraphs: [
          "Check your feet daily, including the soles and between your toes. Use a mirror or ask someone to help if you have trouble seeing the bottoms of your feet. Wear well-fitting shoes and check inside them before putting them on. Contact your healthcare provider promptly if you find a new blister, cut, or sore, even if it doesn’t hurt.",
          "Related service: [Wound Care](/services/wound-care)",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html" },
        ],
      },
      {
        id: "request-evaluation",
        title: "Request a neuropathy evaluation in St. Augustine",
        paragraphs: [
          "If burning, tingling, or numbness keeps coming back, schedule a podiatry visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "lymphedema",
    name: "Lymphedema",
    heading: "Lymphedema Care in St. Augustine, FL",
    intro: [
      "Do your shoes feel tighter by the end of the day? Does your ankle keep swelling, or does your leg feel heavy when you walk? If swelling keeps coming back or never fully goes away, an evaluation can help you understand what may be causing it.",
      "At All About Your Health, our St. Augustine podiatry team evaluates swelling that affects your feet and lower legs and helps you determine the next step.",
    ],
    specialty: "Podiatry",
    tagline: "Evaluation for persistent foot, ankle, and lower-leg swelling",
    summary:
      "Podiatry evaluation for persistent foot, ankle, and lower-leg swelling, with guidance on next steps.",
    seo: {
      title: "Lymphedema Care in St. Augustine, FL",
      description:
        "Get persistent foot, ankle, or leg swelling evaluated at All About Your Health. Request a lymphedema care appointment in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Lymphedema.jpg",
    facts: [],
    sidebar: {
      title: "Swelling that keeps coming back?",
      text: "Our team can evaluate your swelling and help you determine the next step.",
    },
    sections: [
      {
        id: "what-is-lymphedema",
        title: "What is lymphedema?",
        paragraphs: [
          "Lymphedema is swelling caused by a buildup of lymph fluid. It develops when the lymphatic system has trouble draining fluid from tissues. Some people are born with differences in their lymphatic system. Others develop lymphedema after surgery, radiation, or an infection. Persistent swelling can also have other causes, so a medical evaluation helps determine what’s behind it.",
        ],
        sources: [{ label: "NHS", href: "https://www.nhs.uk/conditions/lymphoedema/" }],
      },
      {
        id: "symptoms",
        title: "Symptoms worth getting checked",
        bullets: [
          "Swelling in the foot, ankle, or lower leg that persists or keeps returning",
          "Shoes or socks that feel tighter as the day goes on",
          "A heavy, tight, or achy feeling in the affected leg",
          "Stiffness or difficulty moving the ankle",
          "Skin that gradually becomes thicker or firmer",
        ],
        afterBullets: [
          "Swelling may come and go at first and become more persistent over time. Tell your provider when it started, whether it affects one or both legs, and whether it changes throughout the day.",
        ],
        sources: [{ label: "NHS", href: "https://www.nhs.uk/conditions/lymphoedema/" }],
      },
      {
        id: "evaluation",
        title: "What to expect at your evaluation",
        paragraphs: [
          "Your provider may ask about prior surgery, radiation, infections, and other medical conditions. The exam may include looking at the location and extent of the swelling, checking the skin for changes or open areas, and measuring the affected leg. Depending on the findings, your provider may recommend further testing or referral to a lymphedema specialist.",
        ],
        sources: [{ label: "NHS", href: "https://www.nhs.uk/conditions/lymphoedema/" }],
      },
      {
        id: "management",
        title: "How is lymphedema managed?",
        paragraphs: [
          "Care focuses on controlling swelling, protecting the skin, and helping you stay mobile. A treatment plan may include properly fitted compression garments or bandaging, exercises, daily skin care, and a specialized technique called manual lymphatic drainage. Ask your provider whether compression is appropriate for you and which type and fit to use.",
          "Related service: [Wound Care](/services/wound-care)",
        ],
        sources: [{ label: "NHS", href: "https://www.nhs.uk/conditions/lymphoedema/treatment/" }],
      },
      {
        id: "urgent-care",
        title: "When to seek urgent care",
        alert: [
          "Seek urgent medical care for sudden, unexplained swelling in one leg, especially if it comes with pain, warmth, or skin discoloration. A blood clot can cause these symptoms. Call 911 if you develop sudden shortness of breath or chest pain.",
          "If swollen skin becomes hot, painful, or increasingly red, or you develop a fever, seek prompt medical care. These can be signs of a skin infection called cellulitis.",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/blood-clots/about/" },
          { label: "NHS", href: "https://www.nhs.uk/conditions/Cellulitis/" },
        ],
      },
      {
        id: "request-evaluation",
        title: "Request a swelling evaluation in St. Augustine",
        paragraphs: [
          "If recurring swelling makes it harder to wear shoes, walk comfortably, or care for your skin, schedule a podiatry evaluation at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "dermatology",
    name: "Dermatology",
    heading: "Foot Dermatology in St. Augustine, FL",
    intro:
      "Itchy skin between your toes, a toenail that’s getting thicker, or a rough spot that hurts when you walk can make everyday activities uncomfortable. At All About Your Health, a podiatry evaluation can help you understand what’s causing a skin or toenail change and what care may help.",
    specialty: "Podiatry",
    tagline: "Skin and toenail care for your feet",
    summary: "Podiatry evaluations for foot rashes, toenail changes, and painful spots on the soles.",
    seo: {
      title: "Foot Dermatology in St. Augustine, FL",
      description:
        "Get itchy, peeling feet, thick toenails, or painful spots on your soles evaluated at All About Your Health in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Dermatology.jpg",
    facts: [],
    sidebar: {
      title: "Skin or toenail change bothering you?",
      text: "Our podiatry team can examine it and discuss what care may help.",
    },
    sections: [
      {
        id: "concerns",
        title: "Foot skin and toenail concerns we evaluate",
        subsections: [
          {
            title: "Itchy, peeling, or cracked skin",
            text: "Athlete’s foot can cause itching, flaking, or cracks between the toes or on the soles. If the rash keeps coming back or worsens despite over-the-counter care, an exam can help determine what’s causing it.",
            source: { label: "AAD", href: "https://www.aad.org/public/diseases/a-z/athletes-foot-prevent" },
          },
          {
            title: "Thick, discolored, or brittle toenails",
            text: "A toenail that turns yellow, thickens, or starts to crumble may have a fungal infection. Other conditions can also change how a nail looks. An evaluation helps guide the next step, especially if the nail is painful or makes shoes uncomfortable.",
            source: { label: "AAD", href: "https://www.aad.org/public/diseases/a-z/nail-fungus-symptoms" },
          },
          {
            title: "Rough or painful spots on the sole",
            text: "A plantar wart can feel like a rough patch or a small bump on the bottom of your foot. If a spot hurts when you stand or walk, an exam can help distinguish a wart from a callus or another skin concern.",
            source: { label: "AAD", href: "https://www.aad.org/public/diseases/a-z/warts-symptoms" },
          },
        ],
      },
      {
        id: "your-visit",
        title: "What to expect at your visit",
        paragraphs: [
          "Your podiatrist will ask when the change started, whether it has spread or become painful, and what you’ve tried so far. They’ll examine the affected skin or nail and discuss the next step, which may include home care, further testing, or a referral.",
        ],
      },
      {
        id: "get-checked-promptly",
        title: "When to get a skin or nail change checked promptly",
        paragraphs: [
          "If you have diabetes and notice a new cut, blister, or sore on your foot, contact your healthcare provider promptly, even if it doesn’t hurt. Reduced sensation can make a foot injury easy to miss.",
          "If you notice a new or changing dark streak under a toenail or a spot on your foot that changes in size, shape, or color, schedule an appointment promptly with a dermatologist.",
          "Related service: [Wound Care](/services/wound-care)",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html" },
          {
            label: "AAD",
            href: "https://www.aad.org/public/everyday-care/nail-care-secrets/basics/nail-changes-dermatologist-should-examine",
          },
        ],
      },
      {
        id: "request-evaluation",
        title: "Request a foot skin or toenail evaluation",
        paragraphs: [
          "If an itchy rash, painful spot, or toenail change keeps bothering you, schedule a podiatry visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "physical-therapy",
    name: "Physical Therapy",
    heading: "Physical Therapy for Foot & Ankle Conditions in St. Augustine, FL",
    intro:
      "Does heel pain make your first steps in the morning uncomfortable? Does your ankle still feel weak or unsteady after a sprain? Physical therapy can help you work toward everyday goals, from standing comfortably at work to getting back to your regular walks. At All About Your Health, you can request an evaluation to discuss whether rehabilitation fits your foot or ankle care plan.",
    specialty: "Podiatry",
    tagline: "Rehabilitation for pain, stiffness, and difficulty walking",
    summary:
      "Foot and ankle rehabilitation guidance for heel pain, ankle sprains, stiffness, and difficulty walking.",
    seo: {
      title: "Foot & Ankle Physical Therapy in St. Augustine, FL",
      description:
        "Explore physical therapy for heel pain, ankle sprains, and Achilles pain. Request a foot or ankle evaluation in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Physical-Therapy-Stock-photo-1536x1024.jpg",
    facts: [],
    sidebar: {
      title: "Pain or stiffness holding you back?",
      text: "Request an evaluation to discuss whether rehabilitation fits your foot or ankle care plan.",
    },
    sections: [
      {
        id: "when-pt-may-help",
        title: "When physical therapy may help",
        subsections: [
          {
            title: "Ankle sprains and ongoing instability",
            text: "Rehabilitation may include exercises to regain ankle movement, rebuild strength, and improve balance.",
            source: { label: "Choose PT", href: "https://www.choosept.com/guide/physical-therapy-guide-ankle-sprain" },
          },
          {
            title: "Plantar fasciitis and heel pain",
            text: "When plantar fasciitis is the cause, a physical therapist may recommend exercises and changes to footwear or daily activity.",
            source: { label: "Choose PT", href: "https://www.choosept.com/guide/physical-therapy-guide-plantar-fasciitis" },
          },
          {
            title: "Achilles tendon pain and stiffness",
            text: "A rehabilitation plan may use progressively more challenging exercises to help the tendon tolerate activities such as walking, climbing stairs, or running.",
            source: {
              label: "Choose PT",
              href: "https://www.choosept.com/guide/physical-therapy-guide-achilles-tendon-injuries-tendinopathy",
            },
          },
          {
            title: "Recovery after foot or ankle surgery",
            text: "If your surgeon recommends physical therapy, your plan should follow their instructions about when to put weight on the foot and which movements are safe.",
            source: {
              label: "FootCareMD",
              href: "https://www.footcaremd.org/resources/how-to-help/how-to-prepare-for-foot-or-ankle-surgery-part-3",
            },
          },
        ],
      },
      {
        id: "pt-evaluation",
        title: "What to expect at a physical therapy evaluation",
        paragraphs: [
          "A physical therapist may look at how you walk and check your ankle movement, strength, and balance. You’ll discuss which activities are difficult and what you want to get back to doing. Based on the exam, your plan may include mobility exercises, strengthening, balance practice, and exercises to do at home.",
          "Related services: [Plantar Fasciitis](/services/plantar-fasciitis) · [Achilles Tendonitis](/services/achilles-tendonitis)",
        ],
        sources: [{ label: "Choose PT", href: "https://www.choosept.com/guide/physical-therapy-guide-ankle-sprain" }],
      },
      {
        id: "request-evaluation",
        title: "Request a foot or ankle evaluation in St. Augustine",
        paragraphs: [
          "If pain, stiffness, or weakness is keeping you from your usual activities, contact All About Your Health to discuss your next step. Our office is at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "bunions",
    name: "Bunions",
    heading: "Bunion Treatment in St. Augustine, FL",
    intro:
      "Does a bump near your big toe rub against your shoes? Is your big toe leaning toward the next toe, or does the joint ache after a long day on your feet? At All About Your Health, our podiatry team can evaluate the joint, explain what’s causing your discomfort, and help you choose a care plan that fits your daily activities.",
    specialty: "Podiatry",
    tagline: "Care for painful bunions and big toe joint discomfort",
    summary:
      "Podiatry care for painful bunions, crowded toes, and big toe joint discomfort when walking or wearing shoes.",
    seo: {
      title: "Bunion Treatment in St. Augustine, FL",
      description:
        "Get bunion pain and big toe joint discomfort evaluated at All About Your Health in St. Augustine, FL. Explore your care options and request a visit.",
    },
    heroImage: "/servicesimg/Bunion.jpg",
    facts: [],
    sidebar: {
      title: "Bunion pain slowing you down?",
      text: "Our podiatry team can evaluate the joint and help you choose a care plan that fits your daily activities.",
    },
    sections: [
      {
        id: "what-is-a-bunion",
        title: "What is a bunion?",
        paragraphs: [
          "A bunion is a bony bump on the inside of the foot at the base of the big toe. It develops when the bones around the joint shift and the big toe angles toward the smaller toes. The bump can become irritated when shoes press against it, and the joint may hurt as it bends with each step.",
        ],
        sources: [{ label: "OrthoInfo", href: "https://www.orthoinfo.org/bodypart/foot-ankle/bunions/" }],
      },
      {
        id: "when-to-see-a-podiatrist",
        title: "When should you see a podiatrist?",
        bullets: [
          "The bump is tender, swollen, or regularly rubs against your shoes.",
          "Your big toe is crowding or overlapping the next toe.",
          "Walking, standing, or exercising brings on big toe joint pain.",
          "Wider shoes help a little, but pain still limits your usual activities.",
        ],
        afterBullets: [
          "A bunion can cause discomfort around the bump or in the smaller toes as they become crowded. An evaluation can help identify where the pain is coming from and which options may help.",
        ],
        sources: [{ label: "FootCareMD", href: "https://www.footcaremd.org/foot-and-ankle-conditions/toes/bunions" }],
      },
      {
        id: "bunion-evaluation",
        title: "What to expect at your bunion evaluation",
        paragraphs: [
          "Your podiatrist will ask which shoes and activities make the pain worse, examine your toe alignment, and check how the joint moves. Standing X-rays may help show how the bones line up when you put weight on your foot. Your provider can use those findings to discuss treatment options.",
        ],
        sources: [{ label: "FootCareMD", href: "https://www.footcaremd.org/foot-and-ankle-conditions/toes/bunions" }],
      },
      {
        id: "nonsurgical-care",
        title: "Can a bunion be treated without surgery?",
        paragraphs: [
          "Many people find relief with shoes that have more room around the toes, protective padding, or inserts. These options can reduce pressure and make walking more comfortable. The underlying bone alignment remains the same.",
        ],
        sources: [{ label: "OrthoInfo", href: "https://www.orthoinfo.org/bodypart/foot-ankle/bunions/" }],
      },
      {
        id: "bunion-surgery",
        title: "When is bunion surgery considered?",
        paragraphs: [
          "Surgery may be an option if pain continues despite nonsurgical care and makes it difficult to walk, wear comfortable shoes, or do everyday activities. The goal is to relieve pain and improve function by correcting the alignment. The appropriate procedure depends on your exam, X-rays, and the condition of the joint.",
        ],
        sources: [{ label: "FootCareMD", href: "https://www.footcaremd.org/foot-and-ankle-conditions/toes/bunions" }],
      },
      {
        id: "schedule-evaluation",
        title: "Schedule a bunion evaluation in St. Augustine",
        paragraphs: [
          "If big toe pain is making it hard to find comfortable shoes or stay active, request a visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "ingrown-toenail",
    name: "Ingrown Toenail",
    heading: "Ingrown Toenail Treatment in St. Augustine, FL",
    intro:
      "Does the corner of your toenail hurt when you put on shoes or take a step? Is the skin beside it swollen or tender? At All About Your Health, our podiatry team can examine your toe, check for signs of infection, and discuss treatment based on how severe the problem is and whether it keeps coming back.",
    specialty: "Podiatry",
    tagline: "Care for painful and recurring ingrown toenails",
    summary:
      "Podiatry care for painful or recurring ingrown toenails that make walking or wearing shoes uncomfortable.",
    seo: {
      title: "Ingrown Toenail Treatment in St. Augustine, FL",
      description:
        "Get care for a painful, swollen, or recurring ingrown toenail at All About Your Health. Request a podiatry visit in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Ingrown-Toe-Nail.jpg",
    facts: [],
    sidebar: {
      title: "Painful toenail?",
      text: "Our podiatry team can examine your toe and discuss treatment based on how severe the problem is.",
    },
    sections: [
      {
        id: "what-is-an-ingrown-toenail",
        title: "What is an ingrown toenail?",
        paragraphs: [
          "An ingrown toenail develops when the edge or corner of a nail grows into the surrounding skin. It most often affects the big toe. Shoes that crowd the toes, cutting the nail too short or rounding its corners, and injuring the toe can all contribute.",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/diseases-conditions/ingrown-toenails/symptoms-causes/syc-20355903",
          },
        ],
      },
      {
        id: "signs",
        title: "Signs your toenail should be checked",
        bullets: [
          "Pain or tenderness along one side of the nail",
          "Swelling or irritated skin around the nail edge",
          "Toe pain that makes walking or wearing shoes uncomfortable",
          "An ingrown nail that keeps coming back in the same spot",
        ],
        afterBullets: [
          "Seek prompt medical care if pain is severe, you see pus, or redness or swelling is spreading. If you have diabetes or poor circulation, contact your healthcare provider promptly about an ingrown toenail, especially if the skin is broken or you notice signs of infection.",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/diseases-conditions/ingrown-toenails/symptoms-causes/syc-20355903",
          },
        ],
      },
      {
        id: "podiatry-visit",
        title: "What to expect at your podiatry visit",
        paragraphs: [
          "Your podiatrist will examine the nail and surrounding skin and ask whether this has happened before. For a mild case, a provider may gently lift the nail edge to take pressure off the skin. For a more painful ingrown nail, a provider may numb the toe and remove the affected edge. If the same edge repeatedly grows into the skin, ask whether treating that part of the nail root could reduce the chance of recurrence.",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/diseases-conditions/ingrown-toenails/diagnosis-treatment/drc-20355908",
          },
        ],
      },
      {
        id: "prevention",
        title: "How to reduce the chance of another ingrown toenail",
        paragraphs: [
          "Trim toenails straight across and avoid cutting them too short. Choose shoes with enough room for your toes, particularly during sports or long periods on your feet. If you have trouble seeing or reaching your toenails, ask your podiatrist about safe nail care.",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/diseases-conditions/ingrown-toenails/symptoms-causes/syc-20355903",
          },
        ],
      },
      {
        id: "schedule-evaluation",
        title: "Schedule an ingrown toenail evaluation in St. Augustine",
        paragraphs: [
          "If an ingrown toenail is making it hard to walk comfortably or keeps returning, request a podiatry visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "heel-pain",
    name: "Heel Pain",
    heading: "Heel Pain Treatment in St. Augustine, FL",
    intro:
      "Do your first steps out of bed hurt? Does the back of your heel ache after a walk, or does heel pain build during a long shift? At All About Your Health, our podiatry team can evaluate where it hurts, what brings on the pain, and which treatment options fit the cause.",
    specialty: "Podiatry",
    tagline: "Evaluation and care for pain under or behind the heel",
    summary: "Podiatry evaluation for heel pain that affects your first steps, walking, standing, or exercise.",
    seo: {
      title: "Heel Pain Treatment in St. Augustine, FL",
      description:
        "Get pain under or behind your heel evaluated at All About Your Health. Request a heel pain appointment with a podiatrist in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Heel-Pain.jpg",
    facts: [],
    sidebar: {
      title: "Heel pain slowing you down?",
      text: "Our podiatry team can evaluate where it hurts and which treatment options fit the cause.",
    },
    sections: [
      {
        id: "causes",
        title: "What can cause heel pain?",
        subsections: [
          {
            title: "Pain under the heel",
            text: "Plantar fasciitis often causes pain with the first steps after getting out of bed or standing up after sitting. The pain may ease as you move and return after prolonged standing or walking.",
            source: { label: "Choose PT", href: "https://www.choosept.com/guide/physical-therapy-guide-plantar-fasciitis" },
          },
          {
            title: "Pain at the back of the heel",
            text: "Achilles tendon irritation can cause tenderness or stiffness where the tendon meets the heel or just above it. Walking, climbing stairs, or running may make symptoms more noticeable.",
            source: {
              label: "Choose PT",
              href: "https://www.choosept.com/guide/physical-therapy-guide-achilles-tendon-injuries-tendinopathy",
            },
          },
          {
            title: "Heel pain after an injury or increase in activity",
            text: "A stress fracture is one possible cause. An exam can help determine whether imaging or other testing is needed.",
            source: { label: "Mayo Clinic", href: "https://www.mayoclinic.org/symptoms/heel-pain/basics/causes/sym-20050788" },
          },
        ],
      },
      {
        id: "heel-pain-evaluation",
        title: "What to expect at your heel pain evaluation",
        paragraphs: [
          "Your podiatrist will ask when the pain started, where you feel it, and which shoes or activities make it worse. The exam may include checking for tenderness, assessing foot and ankle movement, and watching how you walk. If certain findings suggest a bone injury or another cause that needs a closer look, your provider may recommend imaging.",
        ],
      },
      {
        id: "treatment",
        title: "How is heel pain treated?",
        paragraphs: [
          "Treatment depends on what’s causing the pain. For plantar fasciitis, your provider may discuss supportive footwear, inserts, or exercises to improve flexibility and strength. For Achilles tendon pain, care may involve adjusting activity and gradually rebuilding strength as the tendon tolerates more. Your provider can help you decide what to modify now and how to return to activities that matter to you.",
        ],
        sources: [
          { label: "Choose PT (plantar fasciitis)", href: "https://www.choosept.com/guide/physical-therapy-guide-plantar-fasciitis" },
          {
            label: "Choose PT (Achilles)",
            href: "https://www.choosept.com/guide/physical-therapy-guide-achilles-tendon-injuries-tendinopathy",
          },
        ],
      },
      {
        id: "when-to-get-checked",
        title: "When to get heel pain checked",
        paragraphs: [
          "Schedule a podiatry visit if heel pain keeps returning, persists despite reducing the activity that triggers it, or changes the way you walk.",
        ],
        alert: [
          "Seek immediate medical care if you have severe heel pain after an injury, significant pain and swelling, or cannot walk or put weight on your foot.",
        ],
        afterBullets: [
          "Related services: [Plantar Fasciitis](/services/plantar-fasciitis) · [Achilles Tendonitis](/services/achilles-tendonitis) · [Physical Therapy](/services/physical-therapy)",
        ],
        sources: [
          { label: "Mayo Clinic", href: "https://www.mayoclinic.org/symptoms/heel-pain/basics/causes/sym-20050788" },
        ],
      },
      {
        id: "schedule-evaluation",
        title: "Schedule a heel pain evaluation in St. Augustine",
        paragraphs: [
          "If heel pain is making it hard to get through a workday, take a walk, or stay active, request a podiatry visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "toenail-fungus",
    name: "Toenail Fungus",
    heading: "Toenail Fungus Treatment in St. Augustine, FL",
    intro:
      "Has a toenail turned yellow, grown thicker, or started to crumble? Maybe it catches on your socks or feels uncomfortable in shoes. At All About Your Health, our podiatry team can examine the nail, determine whether fungus may be causing the change, and discuss treatment options.",
    specialty: "Podiatry",
    tagline: "Evaluation and care for thick, discolored, or brittle toenails",
    summary: "Podiatry evaluation and treatment guidance for thick, discolored, or brittle toenails.",
    seo: {
      title: "Toenail Fungus Treatment in St. Augustine, FL",
      description:
        "Get thick, yellow, or brittle toenails evaluated at All About Your Health. Explore toenail fungus treatment options in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Nail-Fungus-Stock.jpg",
    facts: [],
    sidebar: {
      title: "Thick or discolored toenail?",
      text: "Our podiatry team can examine the nail and discuss treatment options.",
    },
    sections: [
      {
        id: "what-it-looks-like",
        title: "What does toenail fungus look like?",
        paragraphs: [
          "Toenail fungus, also called onychomycosis, can start as discoloration near the tip of a nail. Over time, the nail may thicken, become brittle, change shape, or lift from the skin underneath. Nail injuries and conditions such as psoriasis can cause similar changes, so an exam can help identify the cause.",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/diseases-conditions/nail-fungus/symptoms-causes/syc-20353294",
          },
        ],
      },
      {
        id: "toenail-evaluation",
        title: "What to expect at your toenail evaluation",
        paragraphs: [
          "Your podiatrist will look at the affected nail and surrounding skin and ask when the change started, whether it hurts, and what you’ve already tried. If the cause is unclear, a nail clipping or scraping may be tested before treatment is recommended.",
        ],
        sources: [{ label: "AAD", href: "https://www.aad.org/public/diseases/a-z/nail-fungus-treatment" }],
      },
      {
        id: "treatment",
        title: "How is toenail fungus treated?",
        paragraphs: [
          "If a fungal infection is confirmed, your provider may discuss a prescription treatment applied directly to the nail or an oral antifungal. The choice depends on how much of the nail is affected, your medical history, and any medications you take. Improvement takes time because the damaged part of the nail has to grow out. Look for healthier growth starting at the base of the nail.",
        ],
        sources: [{ label: "AAD", href: "https://www.aad.org/public/diseases/a-z/nail-fungus-treatment" }],
      },
      {
        id: "when-to-get-checked",
        title: "When should you get a toenail checked?",
        paragraphs: [
          "Schedule an evaluation if the nail keeps thickening, becomes painful in shoes, or lifts from the nail bed. If you have diabetes or poor circulation, contact your healthcare provider promptly if you notice a sore, broken skin, or signs of infection around the nail.",
          "Related services: [Foot Dermatology](/services/dermatology) · [Ingrown Toenail](/services/ingrown-toenail)",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/diseases-conditions/diabetes/in-depth/amputation-and-diabetes/art-20048262",
          },
        ],
      },
      {
        id: "schedule-evaluation",
        title: "Schedule a toenail evaluation in St. Augustine",
        paragraphs: [
          "If a thick or discolored toenail is bothering you, request a podiatry visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "pediatric-podiatry",
    name: "Pediatric Podiatry",
    heading: "Pediatric Podiatry in St. Augustine, FL",
    intro:
      "Does your child complain of heel pain after practice, avoid certain shoes, or walk with their toes pointed inward? At All About Your Health, a pediatric podiatry visit can help you understand what’s typical as children grow and what may need further evaluation or treatment.",
    specialty: "Podiatry",
    tagline: "Foot and ankle care for children and teens",
    summary:
      "Foot and ankle evaluations for children and teens with heel pain, flat feet, walking concerns, or ingrown toenails.",
    seo: {
      title: "Pediatric Podiatry in St. Augustine, FL",
      description:
        "Get children’s heel pain, flat feet, walking concerns, and ingrown toenails evaluated at All About Your Health in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Pediatric Podiatry.jpg",
    facts: [],
    sidebar: {
      title: "Concerned about your child’s feet?",
      text: "Our podiatry team can help you understand what’s typical as children grow and what may need care.",
    },
    sections: [
      {
        id: "common-concerns",
        title: "Common foot concerns in children and teens",
        subsections: [
          {
            title: "Heel pain during sports",
            text: "Heel pain that returns with running or jumping can come from irritation of the heel growth plate, called Sever’s disease. It can occur during growth spurts, especially in active children. An evaluation can help identify the cause and guide a return to activity.",
            source: { label: "AAOS", href: "https://www.orthoinfo.org/bodypart/foot-ankle/severs-disease/" },
          },
          {
            title: "Flat feet",
            text: "Flexible flat feet are common in children. The arches may flatten when your child stands and reappear when they sit or stand on tiptoe. Painless flexible flat feet usually need no treatment. If your child has foot pain, stiffness, or trouble keeping up during play, schedule an evaluation.",
            source: { label: "AAOS", href: "https://www.orthoinfo.org/bodypart/foot-ankle/flexible-flatfoot-in-children" },
          },
          {
            title: "Feet that turn inward when walking",
            text: "Intoeing means one or both feet point inward when a child walks or runs. It often improves with growth. If the change comes with pain, swelling, or a limp, have your child evaluated.",
            source: { label: "AAOS", href: "https://www.orthoinfo.org/bodypart/foot-ankle/intoeing/" },
          },
          {
            title: "Painful or ingrown toenails",
            text: "A tender or swollen nail edge can make shoes uncomfortable. Tight footwear, trimming nails too short, or a toe injury can contribute. If the problem keeps coming back, or you notice pus or spreading redness, contact a healthcare provider promptly.",
            source: {
              label: "Mayo Clinic",
              href: "https://www.mayoclinic.org/diseases-conditions/ingrown-toenails/symptoms-causes/syc-20355903",
            },
          },
        ],
      },
      {
        id: "childs-visit",
        title: "What to expect at your child’s visit",
        paragraphs: [
          "Your podiatrist will ask when the concern started and whether it affects school, sports, or play. Depending on the symptoms, they may watch your child walk, check how the feet and ankles move, and look at how their shoes fit. Bring your child’s everyday shoes or sports shoes if pain tends to show up in a particular pair.",
          "Next steps depend on what the exam shows. They may include monitoring a painless change as your child grows, adjusting footwear or activity, or arranging further evaluation when needed.",
        ],
      },
      {
        id: "immediate-care",
        title: "When to seek immediate care",
        alert: [
          "Seek immediate medical care if your child suddenly can’t walk or put weight on the foot, has severe pain after an injury, or has a limp along with fever and a painful or swollen joint.",
        ],
        afterBullets: [
          "Related services: [Heel Pain](/services/heel-pain) · [Ingrown Toenail](/services/ingrown-toenail)",
        ],
        sources: [{ label: "NHS", href: "https://www.nhs.uk/symptoms/limp-in-children/" }],
      },
      {
        id: "schedule-visit",
        title: "Schedule a pediatric podiatry visit in St. Augustine",
        paragraphs: [
          "If your child’s foot or ankle discomfort keeps coming back or interferes with daily activities, request a visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "orthotics",
    name: "Orthotics",
    heading: "Foot Orthotics in St. Augustine, FL",
    intro:
      "Do your arches ache after a long shift? Does heel pain come back on longer walks? At All About Your Health, our podiatry team can evaluate where your foot hurts, how you walk, and what you wear on your feet to help determine whether an insert or custom orthotic may help.",
    specialty: "Podiatry",
    tagline: "Shoe insert evaluations for foot support, cushioning, and pressure relief",
    summary:
      "Podiatry evaluations to help you choose shoe inserts or custom orthotics based on how your feet feel and move.",
    seo: {
      title: "Foot Orthotics in St. Augustine, FL",
      description:
        "Explore shoe inserts and custom foot orthotics for heel pain, arch discomfort, or pressure points at All About Your Health in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Orthotics.jpg",
    facts: [],
    sidebar: {
      title: "Wondering if inserts could help?",
      text: "Our podiatry team can evaluate your feet and shoes and help you choose the right support.",
    },
    sections: [
      {
        id: "what-are-orthotics",
        title: "What are foot orthotics?",
        paragraphs: [
          "Foot orthotics are devices worn inside your shoes. Depending on their design, they can support the foot, cushion sensitive areas, or redistribute pressure when you stand and walk. Some are firmer to guide foot movement. Others are softer to cushion a tender heel, a painful callus, or another area that needs pressure relief.",
        ],
        sources: [
          {
            label: "APMA",
            href: "https://www.apma.org/patients-and-the-public/conditions-affecting-the-foot-and-ankle/prescription-custom-orthotics-and-shoe-inserts/",
          },
        ],
      },
      {
        id: "when-orthotics-help",
        title: "When might an insert or orthotic help?",
        intro: "An evaluation may be helpful if you have:",
        bullets: [
          "Heel or arch pain that returns during walking or standing",
          "Discomfort associated with flat feet or high arches",
          "A painful callus or a spot that feels sore under pressure",
          "Foot fatigue during work, long walks, or exercise",
          "An insert that shifts in your shoe, feels too bulky, or gives you too little support",
        ],
        afterBullets: [
          "For conditions such as plantar fasciitis, an insert may be one part of care alongside footwear changes, exercises, or adjustments to activity.",
        ],
        sources: [{ label: "Choose PT", href: "https://www.choosept.com/guide/physical-therapy-guide-plantar-fasciitis" }],
      },
      {
        id: "otc-vs-custom",
        title: "Over-the-counter inserts and custom orthotics",
        subsectionGrid: true,
        subsections: [
          {
            title: "Over-the-counter inserts",
            text: "Ready-made inserts come in standard sizes and offer different levels of cushioning or arch support. A podiatrist may suggest starting here if a ready-made insert meets your needs.",
          },
          {
            title: "Custom orthotics",
            text: "Prescription devices are made for your feet after an evaluation. They may be considered when your foot shape, movement, or pressure points call for more specific support or cushioning.",
          },
        ],
        afterBullets: [
          "The choice depends on your symptoms, the fit of your shoes, and what the device needs to do for you.",
        ],
        sources: [
          {
            label: "APMA",
            href: "https://www.apma.org/patients-and-the-public/conditions-affecting-the-foot-and-ankle/prescription-custom-orthotics-and-shoe-inserts/",
          },
        ],
      },
      {
        id: "orthotics-evaluation",
        title: "What to expect at your orthotics evaluation",
        paragraphs: [
          "Your podiatrist will ask when the discomfort starts and which shoes or activities make it worse. They may check your foot shape and ankle movement, watch you walk, and look for areas of rubbing or pressure. Bring the shoes you wear most often and any inserts you already use. That lets your provider see how much room you have in your shoes and what support you’re already getting.",
          "Related services: [Heel Pain](/services/heel-pain) · [Plantar Fasciitis](/services/plantar-fasciitis)",
        ],
      },
      {
        id: "schedule-evaluation",
        title: "Schedule an orthotics evaluation in St. Augustine",
        paragraphs: [
          "If foot discomfort keeps cutting your walks short or makes it harder to get through a shift, request a podiatry visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "diabetic-foot-care",
    name: "Diabetic Foot Care",
    heading: "Diabetic Foot Care in St. Augustine, FL",
    intro:
      "A blister from a new pair of shoes can be easy to miss when you have reduced feeling in your feet. At All About Your Health, our podiatry team checks for changes in sensation, circulation, skin, and toenails and helps you build a foot care routine you can follow at home.",
    specialty: "Podiatry",
    tagline: "Routine foot exams, preventive care, and evaluation of foot concerns",
    summary:
      "Routine foot exams and preventive care for people with diabetes, including checks for skin changes, reduced sensation, and pressure spots.",
    seo: {
      title: "Diabetic Foot Care in St. Augustine, FL",
      description:
        "Schedule a diabetic foot exam in St. Augustine, FL. All About Your Health offers preventive foot care and evaluations for numbness, sores, and nail concerns.",
    },
    heroImage: "/servicesimg/Diabetic-Foot-Care.jpg",
    facts: [],
    sidebar: {
      title: "Due for a diabetic foot exam?",
      text: "Our podiatry team can check your feet and help you build a foot care routine you can follow at home.",
    },
    sections: [
      {
        id: "why-it-matters",
        title: "Why foot care matters when you have diabetes",
        paragraphs: [
          "Diabetes can damage nerves and reduce blood flow to the feet. Reduced sensation can make a cut or blister harder to notice, while poor circulation can slow healing. Daily checks and regular foot exams help catch small problems before they become harder to treat.",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html" },
        ],
      },
      {
        id: "foot-exam",
        title: "What happens during a diabetic foot exam?",
        paragraphs: [
          "Your podiatrist will ask about past wounds, changes in how your feet feel, and any trouble with shoes or walking. The exam may include checking your foot pulses and sensation, looking for cuts or pressure spots, and inspecting your toenails and the skin between your toes. Bring your everyday shoes if they rub, feel tight, or leave marks.",
          "Ask your diabetes care team about a comprehensive foot exam at least once a year. You may need more frequent checks if you have reduced sensation, poor circulation, or a history of a foot ulcer.",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/diabetes/hcp/clinical-guidance/diabetes-podiatrist-health.html" },
        ],
      },
      {
        id: "daily-foot-care",
        title: "Daily foot care at home",
        subsectionGrid: true,
        subsections: [
          {
            title: "Check your feet every day",
            text: "Look at the soles, heels, and between the toes. Use a mirror or ask someone to help if you can’t see the bottoms of your feet.",
          },
          {
            title: "Wear shoes that fit well",
            text: "Avoid walking barefoot, even indoors, and check inside your shoes for anything that could rub or injure your feet.",
          },
          {
            title: "Wash and dry your feet carefully",
            text: "Use warm water and dry between your toes. Apply moisturizer to dry skin while keeping the areas between your toes dry.",
          },
          {
            title: "Get help with nails and calluses",
            text: "If you can’t see or reach your toenails safely, ask your podiatrist for help. Avoid cutting corns or calluses yourself.",
          },
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html" },
        ],
      },
      {
        id: "when-to-call",
        title: "When to call about a foot problem",
        paragraphs: [
          "Contact a healthcare provider promptly if you notice a new cut, blister, or sore, even if it doesn’t hurt. Call right away if your foot becomes red, warm, or painful, if a wound starts draining, or if you notice blood under a callus. These changes need prompt assessment.",
          "Related services: [Neuropathy](/services/neuropathy) · [Wound Care](/services/wound-care) · [Vein & Vascular Care](/services/vein-vascular-care)",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/diabetes/treatment/your-diabetes-care-schedule.html" },
        ],
      },
      {
        id: "schedule-exam",
        title: "Schedule a diabetic foot exam in St. Augustine",
        paragraphs: [
          "Whether you’re due for a routine foot exam or have noticed a change in your feet, contact All About Your Health at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "hammertoe",
    name: "Hammertoe",
    heading: "Hammertoe Treatment in St. Augustine, FL",
    intro:
      "Does one of your toes bend at the middle joint and rub against the top of your shoe? A hammertoe can make it hard to find comfortable footwear or get through a long day on your feet. At All About Your Health, our podiatry team can check how the toe moves, identify where pressure is building, and discuss treatment options that fit your daily activities.",
    specialty: "Podiatry",
    tagline: "Care for bent, stiff, or painful toes",
    summary: "Podiatry care for bent toes that rub against shoes, cause painful corns, or make walking uncomfortable.",
    seo: {
      title: "Hammertoe Treatment in St. Augustine, FL",
      description:
        "Get care for bent, stiff, or painful toes at All About Your Health. Explore hammertoe treatment options in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Hammer-Toe.jpg",
    facts: [],
    sidebar: {
      title: "Bent toe rubbing in your shoes?",
      text: "Our podiatry team can check how the toe moves and discuss treatment options that fit your daily activities.",
    },
    sections: [
      {
        id: "what-is-hammertoe",
        title: "What is hammertoe?",
        paragraphs: [
          "A hammertoe bends at the middle joint, most often in the second, third, or fourth toe. The toe may still straighten in the early stages but can become stiff over time. As the joint sticks up, it can rub against the top of your shoe and develop a painful corn.",
        ],
        sources: [{ label: "OrthoInfo", href: "https://www.orthoinfo.org/bodypart/foot-ankle/hammer-toe/" }],
      },
      {
        id: "signs",
        title: "Signs it’s time to get your toe checked",
        bullets: [
          "A toe stays bent or has become harder to straighten.",
          "The raised joint rubs against your shoe.",
          "A painful corn keeps coming back on top of the toe.",
          "Toe pain makes walking or wearing your usual shoes uncomfortable.",
        ],
        afterBullets: [
          "If you have diabetes or poor circulation and notice a new blister, cut, or sore where the toe rubs, contact a healthcare provider promptly, even if it doesn’t hurt.",
        ],
        sources: [
          { label: "CDC", href: "https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html" },
        ],
      },
      {
        id: "hammertoe-evaluation",
        title: "What to expect at your hammertoe evaluation",
        paragraphs: [
          "Your podiatrist will examine the toe, check whether it still straightens, and look for corns or irritated skin. X-rays may help assess the bones and joints when needed. Bring the shoes that give you the most trouble so your provider can see where the toe is rubbing.",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/diseases-conditions/hammertoe-and-mallet-toe/diagnosis-treatment/drc-20350845",
          },
        ],
      },
      {
        id: "treatment",
        title: "How is hammertoe treated?",
        subsectionGrid: true,
        subsections: [
          {
            title: "Nonsurgical care",
            text: "Shoes with more room above and around the toes can reduce rubbing. Depending on how flexible the toe is and where it hurts, your provider may recommend padding, shoe inserts, or toe exercises to relieve pressure and improve comfort.",
          },
          {
            title: "When surgery may be considered",
            text: "If the toe is stiff or pain continues to limit walking and footwear despite nonsurgical care, your provider may discuss whether surgery is appropriate. The approach depends on the toe’s flexibility and alignment.",
          },
        ],
        afterBullets: [
          "Related services: [Bunions](/services/bunions) · [Orthotics](/services/orthotics) · [Diabetic Foot Care](/services/diabetic-foot-care)",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/diseases-conditions/hammertoe-and-mallet-toe/diagnosis-treatment/drc-20350845",
          },
        ],
      },
      {
        id: "schedule-evaluation",
        title: "Schedule a hammertoe evaluation in St. Augustine",
        paragraphs: [
          "If a bent toe keeps rubbing or makes walking uncomfortable, request a podiatry visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "sports-injuries",
    name: "Sports Injuries",
    specialty: "Podiatry",
    tagline: "Sports injury care for the foot and ankle in St. Augustine",
    summary:
      "From sprains and strains to fractures and tendon ruptures, our podiatrists diagnose and treat sports injuries of the foot and ankle.",
    seo: {
      title: "Sports Injuries in St. Augustine",
      description:
        "Ankle sprains, muscle strains, turf toe, fractures and more. Our board certified podiatrists in St. Augustine diagnose, treat and help prevent sports injuries of the foot and ankle.",
    },
    heroImage: "/sports/sports.webp",
    facts: [
      { label: "Common injuries", value: "Sprains, strains, turf toe & fractures" },
      { label: "Caused by", value: "Abrupt trauma or repetitive overuse" },
      { label: "Key to recovery", value: "Early diagnosis and clinical evaluation" },
    ],
    sidebar: {
      title: "Hurt playing sports?",
      text: "Our board certified podiatry team can diagnose your injury and build a treatment plan around you.",
    },
    sections: [
      {
        id: "about-condition",
        title: "Sports Injuries",
        paragraphs: [
          "Sports injuries are unfortunately a common occurrence within the foot and ankle. Frequently, injuries such as ankle sprains, muscle strains/tears, turf toe, fractures and dislocations are seen by podiatrists. As a podiatrist, we are uniquely equipped in the diagnoses, and treatment of sports injuries in the foot and ankle.",
          "We have seen sports injuries as mild as a swollen joint or sore heel, to things as extreme as dislocated ankle joints, fractures, and tendon ruptures requiring surgical intervention. Most sports injuries are caused by abrupt and immediate trauma, or repetitive abuse the a specific area over time. This is then realized in the form of pain or stiffness in said area, and it is very important to seek care for these ailments at either time of recognition or at the time of the immediate and abrupt trauma.",
        ],
      },
      {
        id: "prone-sports",
        title: "Sports That Are Prone to Injury",
        intro:
          "Different sports such as soccer and track put added stress on the legs and feet and can lead to painful drawn-out injuries. Others are:",
        // Photos live in /public/sports
        tiles: [
          { name: "Tennis", image: "/sports/tennis1.webp" },
          { name: "Pickle Ball", image: "/sports/Pickle Ball.jpg" },
          { name: "Basketball", image: "/sports/Airborne Basketball Duel Under Arena Lights.webp" },
          { name: "Golf", image: "/sports/golf.webp" },
        ],
      },
      {
        id: "early-care",
        title: "Why Early Care Matters",
        paragraphs: [
          "Sports injuries can begin as a mild nuisance which over time if left untreated can compound and become much worse. Early diagnosis and clinical evaluation is a must for many of these injuries in order to avoid further injury, and or longstanding chronic changes.",
        ],
        callout:
          "Seek the care of a board certified podiatrist for evaluation, treatment, and prevention of your sports injuries.",
      },
    ],
    providerSlug: "rosana-rodriguez",
  },

  // Specialty overview pages (linked from the footer). Placeholders until content is ready.
  {
    slug: "podiatry",
    name: "Podiatry",
    specialty: "Podiatry",
    tagline: "Foot and ankle care in St. Augustine",
    intro:
      "Heel pain can make your first steps of the day difficult. A painful toenail can make even your usual shoes uncomfortable. At All About Your Health in St. Augustine, our podiatry team evaluates foot and ankle concerns and explains your options based on what’s causing the problem and how it affects your day.",
    summary:
      "Foot and ankle evaluation for heel pain, bunions, toenail problems, neuropathy, diabetic foot care and more.",
    seo: {
      title: "Podiatry in St. Augustine, FL",
      description:
        "Heel pain, painful toenails, bunions, neuropathy or a diabetic foot check? Request a podiatry visit at All About Your Health in St. Augustine, FL.",
    },
    facts: [],
    sidebar: {
      title: "Foot or ankle pain?",
      text: "Our team can evaluate your symptoms and build a treatment plan around you.",
    },
    sections: [
      {
        id: "find-care",
        title: "Find care for your foot or ankle concern",
        subsectionGrid: true,
        subsections: [
          {
            title: "Pain under the heel, especially with your first steps",
            text: "Related services: [Heel Pain](/services/heel-pain) · [Plantar Fasciitis](/services/plantar-fasciitis)",
          },
          {
            title: "Pain or stiffness at the back of the heel",
            text: "Related service: [Achilles Tendonitis](/services/achilles-tendonitis)",
          },
          {
            title: "A painful bump at the big toe joint or a bent toe that rubs in shoes",
            text: "Related services: [Bunions](/services/bunions) · [Hammertoe](/services/hammertoe)",
          },
          {
            title: "A painful nail edge or a thick, discolored toenail",
            text: "Related services: [Ingrown Toenail](/services/ingrown-toenail) · [Toenail Fungus](/services/toenail-fungus)",
          },
          {
            title: "Numbness, burning, or tingling in the feet, or a routine diabetes foot check",
            text: "Related services: [Neuropathy](/services/neuropathy) · [Diabetic Foot Care](/services/diabetic-foot-care)",
          },
          {
            title: "Recurring foot or ankle swelling or circulation concerns",
            text: "Related services: [Vein & Vascular Care](/services/vein-vascular-care) · [Lymphedema](/services/lymphedema)",
          },
          {
            title: "Foot pain or walking concerns in a child or teen",
            text: "Related service: [Pediatric Podiatry](/services/pediatric-podiatry)",
          },
          {
            title: "Questions about shoe inserts or rehabilitation",
            text: "Related services: [Orthotics](/services/orthotics) · [Physical Therapy](/services/physical-therapy)",
          },
        ],
        afterBullets: [
          "You can book a general podiatry evaluation if you’re unsure which service to choose.",
        ],
      },
      {
        id: "what-to-expect",
        title: "What to expect at your podiatry visit",
        paragraphs: [
          "Your podiatrist will ask where the problem started, when you notice it most, and what you’ve already tried. Depending on your concern, the exam may include checking joint movement, watching how you walk, or looking at your skin, toenails, and footwear. If the problem shows up in a particular pair of shoes, bring them along with any inserts you use.",
          "Your next step may involve footwear changes, padding or inserts, exercises, further testing, or a discussion about surgery. Your provider will explain which options fit your symptoms and goals.",
        ],
      },
      {
        id: "urgent-care",
        title: "When to seek prompt care",
        alert: [
          "Seek immediate medical care if you have severe pain or swelling after an injury, or if you can’t walk or put weight on your foot.",
          "If you have diabetes, contact your healthcare provider promptly about a new cut, blister, or sore, even if you don’t feel pain.",
        ],
        sources: [
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/symptom-checker/foot-pain-or-ankle-pain-in-adults-adult/related-factors/itt-20009075",
          },
          {
            label: "CDC",
            href: "https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html",
          },
        ],
      },
      {
        id: "schedule-visit",
        title: "Schedule a podiatry visit in St. Augustine",
        paragraphs: [
          "Whether you’re dealing with pain that keeps coming back or you’re due for a diabetic foot exam, contact All About Your Health at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "rosana-rodriguez",
  },
  {
    slug: "hyperbaric",
    name: "Hyperbaric Medicine",
    specialty: "Hyperbaric Medicine",
    heading: "Hyperbaric Medicine in St. Augustine, FL",
    intro:
      "When a wound hasn’t improved despite ongoing care, your provider may recommend an evaluation for hyperbaric oxygen therapy (HBOT). At All About Your Health, our team reviews your condition and treatment history to help determine whether HBOT belongs in your care plan.",
    tagline: "Hyperbaric oxygen therapy for select wounds and tissue injuries",
    summary: "Hyperbaric medicine evaluations for select hard-to-heal wounds and tissue injuries.",
    seo: {
      title: "Hyperbaric Oxygen Therapy in St. Augustine, FL",
      description:
        "Learn when hyperbaric oxygen therapy may be considered for select diabetic foot ulcers and radiation-related tissue injuries in St. Augustine, FL.",
    },
    heroImage: "/servicesimg/Bright%20modern%20hyperbaric%20oxygen%20chamber.webp",
    heroImageAlt:
      "Clear single-person hyperbaric oxygen chamber with a padded bed in a treatment room",
    facts: [],
    sidebar: {
      title: "Questions about hyperbaric therapy?",
      text: "Our team can review your condition and treatment history to help determine whether HBOT fits your care plan.",
    },
    sections: [
      {
        id: "what-is-hbot",
        title: "What is hyperbaric oxygen therapy?",
        paragraphs: [
          "During HBOT, you breathe pure oxygen in a chamber where the pressure is higher than normal. The increased pressure allows your blood to carry more oxygen to your tissues. For certain conditions, HBOT is used alongside other treatments to support healing.",
        ],
        sources: [
          {
            label: "Johns Hopkins Medicine",
            href: "https://www.hopkinsmedicine.org/health/treatment-tests-and-therapies/hyperbaric-oxygen-therapy-for-wound-healing",
          },
        ],
      },
      {
        id: "when-considered",
        title: "When might HBOT be considered?",
        subsections: [
          {
            title: "Certain diabetic foot ulcers",
            text: "HBOT may be considered for some advanced ulcers that haven’t improved with standard wound care. The decision depends on how severe the wound is and how it has responded to treatment.",
            source: { label: "UHMS", href: "https://www.uhms.org/" },
          },
          {
            title: "Tissue damage after radiation treatment",
            text: "A hyperbaric evaluation may help determine whether HBOT is appropriate when prior radiation has damaged tissue and affected healing.",
            source: {
              label: "Johns Hopkins Medicine",
              href: "https://www.hopkinsmedicine.org/health/treatment-tests-and-therapies/hyperbaric-oxygen-therapy-for-wound-healing",
            },
          },
          {
            title: "Certain skin grafts or flaps at risk of failing",
            text: "In select cases, the surgical care team may consider HBOT as part of the treatment plan.",
            source: {
              label: "Johns Hopkins Medicine",
              href: "https://www.hopkinsmedicine.org/health/treatment-tests-and-therapies/hyperbaric-oxygen-therapy-for-wound-healing",
            },
          },
        ],
      },
      {
        id: "evaluation",
        title: "What to expect at your evaluation",
        paragraphs: [
          "Your provider will review why you were referred, which treatments you’ve already tried, and any medical conditions or medications that could affect treatment. If HBOT is appropriate, the team will explain how it fits with your current care, how often you may need to come in, and how they’ll monitor your progress. Bring your medication list and any relevant wound care records or referral paperwork.",
        ],
      },
      {
        id: "treatment-session",
        title: "What does a treatment session feel like?",
        paragraphs: [
          "As the chamber pressure gradually increases, your ears may feel full or pop, much like they do on an airplane. Your care team can show you how to equalize the pressure and explain what to report during a session. Possible side effects include ear or sinus discomfort and temporary vision changes. Your provider will review the risks that apply to you before treatment.",
          "Related services: [Wound Care](/services/wound-care) · [Diabetic Foot Care](/services/diabetic-foot-care)",
        ],
        sources: [
          {
            label: "Johns Hopkins Medicine",
            href: "https://www.hopkinsmedicine.org/health/treatment-tests-and-therapies/hyperbaric-oxygen-therapy-for-wound-healing",
          },
          {
            label: "Mayo Clinic",
            href: "https://www.mayoclinic.org/tests-procedures/hyperbaric-oxygen-therapy/about/pac-20394380",
          },
        ],
      },
      {
        id: "request-evaluation",
        title: "Request a hyperbaric medicine evaluation",
        paragraphs: [
          "If your provider referred you for HBOT or you have questions about whether it fits your wound care plan, contact All About Your Health at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "yesenia-justiniano",
  },
  {
    slug: "regenerative-medicine",
    name: "Regenerative Medicine",
    specialty: "Regenerative Medicine",
    heading: "Regenerative Medicine in St. Augustine, FL",
    intro:
      "If you’re noticing gradual hair thinning or changes in your skin, it can be hard to tell which treatments are worth considering. At All About Your Health, a consultation starts with what you’ve noticed, what you want to improve, and what you’ve already tried. Your provider can review your health history and explain the options that may fit your goals.",
    heroImage: "/servicesimg/Modern%20medical%20consultation%20in%20soft%20daylight.webp",
    heroImageAlt: "Clinician in navy scrubs speaking with a patient in a consultation room",
    tagline: "Consultations for hair restoration and skin rejuvenation",
    summary:
      "Consultations for hair thinning and skin rejuvenation, with guidance on treatment options, expected results, and downtime.",
    seo: {
      title: "Regenerative Medicine in St. Augustine, FL",
      description:
        "Discuss hair thinning and skin rejuvenation at All About Your Health in St. Augustine, FL. Request a consultation to explore your options.",
    },
    facts: [],
    sidebar: {
      title: "Interested in regenerative medicine?",
      text: "Request a consultation to discuss hair thinning or skin rejuvenation and the options that may fit your goals.",
    },
    sections: [
      {
        id: "hair-restoration",
        title: "Hair restoration consultations",
        paragraphs: [
          "Have you noticed a widening part, a receding hairline, or less fullness than you used to have? Hair loss has several possible causes, and treatment depends on what’s driving it. Your provider can discuss when the thinning started, review your medical history, and help determine whether further evaluation or a dermatology referral would be appropriate.",
        ],
        sources: [
          {
            label: "AAD",
            href: "https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat",
          },
        ],
      },
      {
        id: "skin-rejuvenation",
        title: "Skin rejuvenation consultations",
        paragraphs: [
          "If changes in skin texture, fine lines, or overall appearance are bothering you, tell your provider which concern matters most to you. A consultation is an opportunity to review your skin history, previous treatments, and how much downtime you can plan for. If a procedure is recommended, ask what improvement is realistic, when you might see it, and what aftercare involves.",
        ],
      },
      {
        id: "questions-to-ask",
        title: "What to ask before choosing a treatment",
        paragraphs: [
          "Treatments marketed as regenerative medicine differ in their evidence, risks, and intended uses. The FDA advises patients to ask about the specific product being offered and whether it is approved for the proposed use, when approval is required.",
        ],
        bullets: [
          "What treatment or product are you recommending for my concern?",
          "What evidence supports its use for people with my condition?",
          "What are the possible side effects, and how much downtime should I expect?",
          "How many visits might I need, and what will the full course cost?",
          "What other options should I consider?",
        ],
        sources: [
          {
            label: "FDA",
            href: "https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/important-patient-and-consumer-information-about-regenerative-medicine-therapies",
          },
        ],
      },
      {
        id: "request-consultation",
        title: "Request a consultation in St. Augustine",
        paragraphs: [
          "If you’d like to discuss hair thinning or skin rejuvenation, request a consultation at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "frank-michael-alea",
  },
  {
    slug: "infectious-disease",
    name: "Infectious Disease",
    specialty: "Infectious Disease",
    heading: "Infectious Disease Care in St. Augustine, FL",
    intro:
      "Specialist evaluations for persistent, recurring, and complex infections, with follow-up after hospital treatment.",
    tagline: "Evaluation for persistent and recurring infections",
    summary:
      "Specialist evaluations for persistent, recurring, and complex infections, with follow-up after hospital treatment.",
    seo: {
      title: "Infectious Disease Care in St. Augustine, FL",
      description:
        "Request an infectious disease consultation in St. Augustine, FL, for persistent or recurring infections, hospital follow-up, or HIV care.",
    },
    heroImage: "/servicesimg/Doctor%20and%20patient%20review%20lab%20results.webp",
    heroImageAlt: "Doctor and patient reviewing lab results together",
    facts: [],
    sidebar: {
      title: "Concerned about an infection?",
      text: "Our team can evaluate your symptoms and build a treatment plan around you.",
    },
    sections: [
      {
        id: "what-to-expect",
        title: "What to expect at your infectious disease visit",
        paragraphs: [
          "Your specialist will ask when the infection started, what treatments you’ve taken, and whether your symptoms changed during or after treatment. They may review lab results, cultures, imaging reports, and hospital records to decide whether additional testing or a change in treatment is appropriate.",
          "Bring your medication list, any recent culture or lab results, and your discharge paperwork if you were hospitalized. If you know the names of the antibiotics you’ve taken and when you took them, bring that information too.",
        ],
      },
      {
        id: "emergency-care",
        title: "When to seek emergency care",
        alert: [
          "Call 911 if someone with a suspected or known infection develops new confusion, has trouble breathing, or is difficult to wake. These symptoms can occur with sepsis, a life-threatening emergency that needs immediate medical attention.",
        ],
        sources: [{ label: "CDC", href: "https://www.cdc.gov/sepsis/about/" }],
      },
      {
        id: "schedule-consultation",
        title: "Schedule an infectious disease consultation",
        paragraphs: [
          "If you’ve been referred for an infection that hasn’t cleared, keeps returning, or needs follow-up after hospitalization, request a visit at All About Your Health, located at 2005 Highway US 1, St. Augustine, FL.",
        ],
        cta: true,
      },
    ],
    providerSlug: "francisco-de-jesus",
  },
];

// Link for a treatment name if it has its own page, otherwise undefined
export function serviceHref(name: string) {
  const n = name.toLowerCase();
  const s = services.find(
    (x) => x.name.toLowerCase() === n || x.aliases?.some((a) => a.toLowerCase() === n),
  );
  return s ? `/services/${s.slug}` : undefined;
}
