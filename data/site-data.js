/*
  Everything the site shows lives in this one file. To add a software project, copy one object
  in `projects` and change its words, links and pictures. Nothing else needs to change.
  To show WhatsApp or email on the Contact section, fill in the two empty `contact` values.
*/
window.SHOWCASE = {
  site: {
    name: { en: 'Mohammad Khan', bn: 'মোহাম্মদ খান' },
    contact: {
      github: 'https://github.com/Mohammadkhan01',
      whatsapp: '', // digits only with country code, for example 8801XXXXXXXXX
      email: ''     // for example name@example.com
    }
  },

  projects: [
    {
      slug: 'farmops',
      type: 'farm',
      name: 'FarmOps',
      tagline: {
        en: 'Know what every pond, shed and plot really earns.',
        bn: 'প্রতিটি পুকুর, শেড ও জমি আসলে কত আয় করছে, জানুন।'
      },
      summary: {
        en: 'Farm operations and profit for small farms. Record each expense once and FarmOps shares it across the ponds, sheds and plots it served, then shows what every production cycle earned.',
        bn: 'ছোট খামারের কাজ ও লাভের হিসাব। খরচ একবার লিখুন, FarmOps সেটি যেসব পুকুর, শেড ও জমির কাজে লেগেছে সেগুলোর মধ্যে ভাগ করে দেয়, তারপর প্রতিটি উৎপাদন চক্র কত আয় করল তা দেখায়।'
      },
      problem: {
        en: 'On a small farm the electricity bill, the feed and the wages serve many ponds and sheds at once, so nobody knows which batch made money. Workers also need a simple list of the day\u2019s jobs, and buyers owe money that gets forgotten.',
        bn: 'ছোট খামারে বিদ্যুৎ বিল, খাবার আর মজুরি একসাথে অনেক পুকুর ও শেডের কাজে লাগে, তাই কোন ব্যাচ লাভ করল তা কেউ জানে না। শ্রমিকদের দিনের কাজের একটা সহজ তালিকাও দরকার, আর ক্রেতার কাছে পাওনা টাকা ভুলে যাওয়া হয়।'
      },
      features: {
        en: [
          'Shared costs are split across the ponds, sheds and plots they served, with a line-by-line explanation',
          'Profit and loss for every cattle, goat, poultry, fish and vegetable cycle',
          'A daily routine checklist that workers tick off, without seeing any money screens',
          'Collect eggs, milk and vegetables, and record what each buyer still owes',
          'Stock, wages and attendance, suppliers, and a cash and bank book',
          'A record for each cow and goat, and an Eid sale planner',
          'Installs on a phone and keeps working without a connection'
        ],
        bn: [
          'ভাগাভাগি খরচ যেসব পুকুর, শেড ও জমির কাজে লেগেছে সেগুলোর মধ্যে ভাগ হয়, প্রতিটি লাইনের ব্যাখ্যাসহ',
          'গরু, ছাগল, হাঁস-মুরগি, মাছ ও সবজির প্রতিটি চক্রের লাভ-ক্ষতি',
          'দৈনিক কাজের তালিকা, যেটা শ্রমিকরা টিক দেয়, কিন্তু টাকার কোনো পাতা দেখে না',
          'ডিম, দুধ ও সবজি সংগ্রহ, আর কোন ক্রেতার কাছে কত পাওনা তার হিসাব',
          'মজুদ, মজুরি ও হাজিরা, সরবরাহকারী, এবং নগদ ও ব্যাংক খাতা',
          'প্রতিটি গরু ও ছাগলের আলাদা রেকর্ড, এবং ঈদের বিক্রির পরিকল্পনা',
          'ফোনে ইনস্টল হয় এবং ইন্টারনেট ছাড়াও চলে'
        ]
      },
      tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'SQLite', 'PWA'],
      facts: [
        { k: { en: 'Languages', bn: 'ভাষা' }, v: { en: 'English and Bangla', bn: 'ইংরেজি ও বাংলা' } },
        { k: { en: 'Works on', bn: 'যেখানে চলে' }, v: { en: 'Phone and desktop, installable, works offline', bn: 'ফোন ও ডেস্কটপে, ইনস্টল করা যায়, অফলাইনেও চলে' } },
        { k: { en: 'Roles', bn: 'ভূমিকা' }, v: { en: 'Owner, Manager and Worker', bn: 'মালিক, ম্যানেজার ও শ্রমিক' } },
        { k: { en: 'Database', bn: 'ডাটাবেজ' }, v: { en: 'SQL Server, or SQLite for a quick start', bn: 'SQL Server, অথবা দ্রুত শুরুর জন্য SQLite' } }
      ],
      links: { code: 'https://github.com/Mohammadkhan01/planalyze', demoVideo: 'assets/video/farmops-demo-bangla.mp4' },
      videoNote: { en: 'Bangla walkthrough of FarmOps', bn: 'FarmOps-এর বাংলা ভিডিও পরিচিতি' },
      hero: 'assets/img/farmops-dashboard.jpg',
      shots: [
        { src: 'assets/img/farmops-dashboard.jpg', alt: { en: 'FarmOps dashboard showing profit by cycle and what needs attention today', bn: 'FarmOps ড্যাশবোর্ড: চক্র অনুযায়ী লাভ এবং আজ কী দেখা দরকার' } },
        { src: 'assets/img/farmops-performance.jpg', alt: { en: 'FarmOps batch performance page with death rate, cost per head and profit so far', bn: 'FarmOps ব্যাচের কার্যক্ষমতার পাতা: মৃত্যুর হার, মাথাপিছু খরচ ও এ পর্যন্ত লাভ' } },
        { src: 'assets/img/farmops-animals.jpg', alt: { en: 'FarmOps animals page listing each cow and goat', bn: 'FarmOps পশুর পাতা: প্রতিটি গরু ও ছাগলের তালিকা' } },
        { src: 'assets/img/farmops-collect.jpg', alt: { en: 'FarmOps collect page for eggs, milk and vegetables', bn: 'FarmOps সংগ্রহের পাতা: ডিম, দুধ ও সবজি' } },
        { src: 'assets/img/farmops-m-dashboard.jpg', phone: true, alt: { en: 'FarmOps dashboard on a phone', bn: 'ফোনে FarmOps ড্যাশবোর্ড' } }
      ]
    },
    {
      slug: 'khan-invoiceos',
      type: 'business',
      name: 'Khan InvoiceOS',
      tagline: {
        en: 'Photograph the supplier invoice. Check it. Approve it. Export to Excel.',
        bn: 'সরবরাহকারীর চালানের ছবি তুলুন, যাচাই করুন, অনুমোদন দিন, এক্সেলে নিন।'
      },
      summary: {
        en: 'For distributors and wholesalers who receive stacks of supplier invoices. It reads each invoice from a photo or PDF, shows the original beside the extracted fields so a person can check it, and only approved invoices reach the reports and the Excel export.',
        bn: 'যেসব পরিবেশক ও পাইকারি ব্যবসায়ীর কাছে সরবরাহকারীর চালানের স্তূপ জমে, তাদের জন্য। ছবি বা PDF থেকে চালান পড়ে, মূল কাগজটা পাশে রেখে তথ্যগুলো দেখায় যাতে একজন মানুষ যাচাই করতে পারে, আর শুধু অনুমোদিত চালানই রিপোর্ট ও এক্সেলে যায়।'
      },
      problem: {
        en: 'Invoices arrive as photos, PDFs and paper, in Bangla and English, and someone retypes them into Excel. Mistakes slip in, the same invoice gets entered twice, and nobody can say who approved what.',
        bn: 'চালান আসে ছবি, PDF ও কাগজে, বাংলা ও ইংরেজিতে, আর কেউ একজন সেগুলো আবার এক্সেলে টাইপ করে। ভুল ঢুকে যায়, একই চালান দুবার ওঠে, আর কে কী অনুমোদন করল তা কেউ বলতে পারে না।'
      },
      features: {
        en: [
          'Reads Bangla and English invoices from a phone photo or a PDF, on the device',
          'The original document sits beside the fields, so a person checks each value',
          'Warns when the numbers do not add up, and when an invoice looks like a duplicate',
          'Approving a duplicate needs a written reason',
          'Roles for owner, admin, manager, officer and viewer, and a history of every change',
          'Search and filter, a supplier list, and a three-sheet Excel export',
          'Each company sees only its own invoices'
        ],
        bn: [
          'ফোনের ছবি বা PDF থেকে বাংলা ও ইংরেজি চালান পড়ে, ডিভাইসের ভেতরেই',
          'মূল কাগজ পাশে থাকে, তাই একজন মানুষ প্রতিটি মান যাচাই করতে পারে',
          'হিসাব না মিললে এবং চালান ডুপ্লিকেট মনে হলে সতর্ক করে',
          'ডুপ্লিকেট অনুমোদন করতে লিখিত কারণ লাগে',
          'মালিক, অ্যাডমিন, ম্যানেজার, অফিসার ও ভিউয়ারের ভূমিকা, আর প্রতিটি পরিবর্তনের ইতিহাস',
          'সার্চ ও ফিল্টার, সরবরাহকারীর তালিকা, এবং তিন শিটের এক্সেল এক্সপোর্ট',
          'প্রতিটি কোম্পানি শুধু নিজের চালান দেখে'
        ]
      },
      tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'SQLite', 'Tesseract OCR', 'Excel export'],
      facts: [
        { k: { en: 'Languages', bn: 'ভাষা' }, v: { en: 'English and Bangla, including Bangla invoices', bn: 'ইংরেজি ও বাংলা, বাংলা চালানসহ' } },
        { k: { en: 'Works on', bn: 'যেখানে চলে' }, v: { en: 'Phone camera and desktop browser', bn: 'ফোনের ক্যামেরা ও ডেস্কটপ ব্রাউজারে' } },
        { k: { en: 'Roles', bn: 'ভূমিকা' }, v: { en: 'Owner, Admin, Manager, Officer, Viewer', bn: 'মালিক, অ্যাডমিন, ম্যানেজার, অফিসার, ভিউয়ার' } },
        { k: { en: 'Database', bn: 'ডাটাবেজ' }, v: { en: 'SQL Server, or SQLite for a quick start', bn: 'SQL Server, অথবা দ্রুত শুরুর জন্য SQLite' } }
      ],
      links: { code: 'https://github.com/Mohammadkhan01/khan-invoiceos', demoVideo: 'assets/video/khan-invoiceos-demo-bangla.mp4' },
      videoNote: { en: 'Bangla walkthrough of Khan InvoiceOS', bn: 'Khan InvoiceOS-এর বাংলা ভিডিও পরিচিতি' },
      hero: 'assets/img/invoiceos-review.jpg',
      shots: [
        { src: 'assets/img/invoiceos-review.jpg', alt: { en: 'Khan InvoiceOS review page with the original invoice beside the extracted fields and a duplicate warning', bn: 'Khan InvoiceOS রিভিউ পাতা: মূল চালান পাশে, বের করা তথ্য এবং ডুপ্লিকেট সতর্কতা' } },
        { src: 'assets/img/invoiceos-list.jpg', alt: { en: 'Khan InvoiceOS invoice list with supplier, number, date, total and status', bn: 'Khan InvoiceOS চালানের তালিকা: সরবরাহকারী, নম্বর, তারিখ, মোট ও অবস্থা' } },
        { src: 'assets/img/invoiceos-dashboard.jpg', alt: { en: 'Khan InvoiceOS dashboard with this month\u2019s counts and latest invoices', bn: 'Khan InvoiceOS ড্যাশবোর্ড: এই মাসের সংখ্যা ও সর্বশেষ চালান' } },
        { src: 'assets/img/invoiceos-m-invoices.jpg', phone: true, alt: { en: 'Khan InvoiceOS invoice list on a phone, in Bangla', bn: 'ফোনে Khan InvoiceOS চালানের তালিকা, বাংলায়' } }
      ]
    }
  ]
};
