export type Locale = 'en' | 'fa';

export const profile = {
  email: 'mohammadiahad93@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahadmohammadi/',
  github: 'https://github.com/hephaestuse',
  telegram: '',
};

export const liveProjects = [
  { slug: 'np-studio', url: 'https://np-studio.com/', name: { en: 'NP Studio', fa: 'استودیو ان‌پی' }, kind: { en: 'Architecture studio', fa: 'استودیو معماری' } },
  { slug: 'notash', url: 'https://notash-group.com/', name: { en: 'Notash Group', fa: 'گروه نوتاش' }, kind: { en: 'Construction group', fa: 'گروه ساختمانی' } },
  { slug: 'cyan', url: 'https://cyan-buildings.com/', name: { en: 'Cyan Buildings', fa: 'سایان' }, kind: { en: 'Residential development', fa: 'توسعهٔ مسکونی' } },
  { slug: 'bon', url: 'https://bonconstructionco.com/home', name: { en: 'Bon Construction', fa: 'گروه ساختمانی بُن' }, kind: { en: 'Construction group', fa: 'گروه ساختمانی' } },
  { slug: 'khane-bana', url: 'https://khanebana.com/', name: { en: 'Khane Bana', fa: 'خانه بنا' }, kind: { en: 'Real estate development', fa: 'توسعهٔ املاک' } },
];

export const copy = {
  en: {
    name: ['Ahad', 'Mohammadi'], role: 'Full-stack JavaScript developer', location: 'Mashhad, Iran',
    intro: 'I build web applications from the database up, with an eye for the person who uses them and the team that maintains them.',
    skip: 'Skip to content', navigation: 'Section navigation', work: 'Work', about: 'About', contact: 'Contact', theme: 'Toggle light or dark theme',
    callback: 'Request a callback', chooseProject: 'Explore a project', readProject: 'Read the case study', workTitle: 'Selected work.', workIntro: 'Public websites for architecture and construction, alongside two product case studies.',
    liveWork: 'Live websites', caseStudies: 'Product case studies', visitSite: 'Visit website',
    material: { kind: 'Product architecture', title: 'Material Bank Nabshy', body: 'I designed and built a system for managing materials and products. I modeled more than 20 core entities in PostgreSQL, built the API and interface, and documented the project so the team could extend it.', proof: 'Designed from the database up', diagram: ['Data model', 'Type-safe API', 'Management UI'] },
    wiki: { kind: 'Frontend development', title: 'WikiQ admin panel', body: 'I built ticket management, permissions, and complex admin forms. I also reworked the table generator into a reusable component, cutting that part of the code from about 700 lines to 400.', proof: 'Refactoring the table generator', before: 'Before · ~700 lines', after: 'After · ~400 lines' },
    aboutTitle: 'A little about me.', bio: 'I like taking a problem from requirements to a working product. I take ownership of the details and care about leaving code my teammates can understand and build on.',
    stack: 'Tools I work with', contactTitle: 'Let’s talk.', contactBody: 'Tell me what’s on your mind and leave a number. I’ll call you back. You can also reach me directly:',
    fieldName: 'Name', fieldPhone: 'Phone number', fieldMessage: 'Message', privacy: 'I’ll use your phone number only to return your call.',
    send: 'Send callback request', sending: 'Sending…', saved: 'Request received. I’ll call you back.', again: 'Send another request',
    invalid: { name: 'Enter a name between 2 and 100 characters.', phone: 'Enter a phone number with 7 to 15 digits, including your area or country code if needed.', message: 'Enter a message between 5 and 2,000 characters.' },
    limited: 'Too many requests. Try again in an hour or contact me directly.', failed: 'Your request wasn’t saved. Try again or contact me directly.',
    inbox: 'Callback inbox', private: 'Private · Owner access', login: 'Sign in', logout: 'Sign out', back: 'Back to portfolio',
    username: 'Username', password: 'Password', signInError: 'Couldn’t sign in. Check your credentials or try again later.',
    noRequests: 'No callback requests yet.', pending: 'Awaiting callback', called: 'Called', mark: 'Mark as called', remove: 'Delete request',
    loadError: 'The inbox couldn’t load. Refresh to try again.', updateError: 'The request could not be updated. Try again.', processing: 'Saving…',
  },
  fa: {
    name: ['احد', 'محمدی'], role: 'توسعه‌دهنده فول‌استک جاوااسکریپت', location: 'مشهد، ایران',
    intro: 'وب‌اپلیکیشن‌ها را از پایگاه داده تا رابط کاربری می‌سازم؛ با توجه به کسی که از آن استفاده می‌کند و تیمی که آن را توسعه می‌دهد.',
    skip: 'پرش به محتوا', navigation: 'پیوندهای بخش‌ها', work: 'پروژه‌ها', about: 'درباره من', contact: 'تماس', theme: 'تغییر پوسته روشن یا تیره',
    callback: 'درخواست تماس', chooseProject: 'انتخاب پروژه', readProject: 'خواندن جزئیات پروژه', workTitle: 'پروژه‌های منتخب', workIntro: 'وب‌سایت‌های منتشرشده در حوزهٔ معماری و ساخت‌وساز، در کنار دو مطالعهٔ موردی محصول.',
    liveWork: 'وب‌سایت‌های منتشرشده', caseStudies: 'مطالعه‌های موردی محصول', visitSite: 'بازدید از وب‌سایت',
    material: { kind: 'معماری محصول', title: 'بانک متریال نبشی', body: 'سامانه‌ای برای مدیریت متریال و محصولات طراحی و توسعه دادم. بیش از ۲۰ موجودیت اصلی را در PostgreSQL مدل کردم، API و رابط کاربری را ساختم و پروژه را برای توسعه تیم مستند کردم.', proof: 'طراحی از پایگاه داده تا رابط کاربری', diagram: ['مدل داده', 'API تایپ‌سیف', 'رابط مدیریت'] },
    wiki: { kind: 'توسعه فرانت‌اند', title: 'پنل مدیریت ویکی‌کیو', body: 'مدیریت تیکت، سطح دسترسی و فرم‌های پیچیده پنل را توسعه دادم. مولد جدول را هم به مؤلفه‌ای قابل استفاده مجدد تبدیل کردم و کد آن بخش را از حدود ۷۰۰ خط به ۴۰۰ خط رساندم.', proof: 'بازطراحی مولد جدول', before: 'قبل · حدود ۷۰۰ خط', after: 'بعد · حدود ۴۰۰ خط' },
    aboutTitle: 'کمی درباره من', bio: 'دوست دارم مسئله‌ای را از مرحله شناخت نیازها تا ساخت محصولی قابل استفاده دنبال کنم. مسئولیت جزئیات را می‌پذیرم و تلاش می‌کنم کدی بنویسم که هم‌تیمی‌هایم بتوانند آن را بفهمند و توسعه دهند.',
    stack: 'ابزارهایی که با آن‌ها کار می‌کنم', contactTitle: 'گفت‌وگو کنیم', contactBody: 'موضوع و شماره‌تان را بنویسید تا با شما تماس بگیرم. از راه‌های زیر هم می‌توانید مستقیم با من در ارتباط باشید:',
    fieldName: 'نام', fieldPhone: 'شماره تماس', fieldMessage: 'پیام', privacy: 'از شماره شما فقط برای تماس با خودتان استفاده می‌کنم.',
    send: 'ارسال درخواست تماس', sending: 'در حال ارسال…', saved: 'درخواست ثبت شد. با شما تماس می‌گیرم.', again: 'ارسال درخواست دیگر',
    invalid: { name: 'نام باید بین ۲ تا ۱۰۰ نویسه باشد.', phone: 'شماره‌ای با ۷ تا ۱۵ رقم وارد کنید؛ در صورت نیاز با پیش‌شماره شهر یا کشور.', message: 'پیام باید بین ۵ تا ۲۰۰۰ نویسه باشد.' },
    limited: 'تعداد درخواست‌ها زیاد است. یک ساعت دیگر امتحان کنید یا مستقیم تماس بگیرید.', failed: 'درخواست ثبت نشد. دوباره امتحان کنید یا مستقیم با من در تماس باشید.',
    inbox: 'درخواست‌های تماس', private: 'خصوصی · دسترسی مالک', login: 'ورود', logout: 'خروج', back: 'بازگشت به سایت',
    username: 'نام کاربری', password: 'رمز عبور', signInError: 'ورود انجام نشد. اطلاعات را بررسی کنید یا بعداً دوباره امتحان کنید.',
    noRequests: 'هنوز درخواست تماسی ثبت نشده است.', pending: 'در انتظار تماس', called: 'تماس گرفته شد', mark: 'ثبت انجام تماس', remove: 'حذف درخواست',
    loadError: 'درخواست‌ها بارگیری نشدند. صفحه را تازه‌سازی کنید.', updateError: 'درخواست به‌روزرسانی نشد. دوباره امتحان کنید.', processing: 'در حال ذخیره…',
  },
};
