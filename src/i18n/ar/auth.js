// Arabic strings for the auth area. Keys are the exact English text passed to t().
export default {
  // ── Login / sign-up page ──────────────────────────────────
  'Back to café': 'العودة إلى المقهى',
  'Bon retour': 'أهلاً بعودتك',
  'Rejoignez-nous': 'انضمّ إلينا',
  'Welcome back to Café Trianon': 'مرحباً بعودتك إلى كافيه تريانون',
  'Become part of the Trianon family': 'كن جزءاً من عائلة تريانون',
  'Sign in to reorder your favourites, track your orders and manage your table bookings.':
    'سجّل الدخول لتطلب أطباقك المفضلة مجدداً، وتتابع طلباتك، وتدير حجوزات طاولتك.',
  'Create an account to order ahead, save your favourites and reserve your table in seconds.':
    'أنشئ حساباً لتطلب مسبقاً، وتحفظ أطباقك المفضلة، وتحجز طاولتك في ثوانٍ.',
  'Sign in': 'تسجيل الدخول',
  'Create account': 'إنشاء حساب',
  'Create your account': 'أنشئ حسابك',
  'Create an account': 'أنشئ حساباً',
  'Enter your details to continue.': 'أدخل بياناتك للمتابعة.',
  'It only takes a moment.': 'لن يستغرق الأمر سوى لحظة.',
  'Full name': 'الاسم الكامل',
  'Email address': 'البريد الإلكتروني',
  'Password': 'كلمة المرور',
  'Confirm password': 'تأكيد كلمة المرور',
  'Toggle password visibility': 'إظهار كلمة المرور أو إخفاؤها',
  'Strength: {level}': 'قوة كلمة المرور: {level}',
  'Too short': 'قصيرة جداً',
  'Weak': 'ضعيفة',
  'Fair': 'مقبولة',
  'Good': 'جيدة',
  'Excellent': 'ممتازة',
  'Remember me': 'تذكّرني',
  'Forgot password?': 'نسيت كلمة المرور؟',
  'or': 'أو',
  'Continue with Google': 'المتابعة باستخدام Google',
  'Demo admin:': 'حساب المشرف التجريبي:',
  'Tap to fill in the form': 'انقر لتعبئة النموذج',
  'New to Café Trianon?': 'جديد في كافيه تريانون؟',
  'Already have an account?': 'لديك حساب بالفعل؟',

  // Form validation
  'Please tell us your name.': 'يرجى إخبارنا باسمك.',
  'Enter a valid email address.': 'أدخل بريداً إلكترونياً صحيحاً.',
  'Password must be at least 6 characters.': 'يجب ألا تقل كلمة المرور عن 6 أحرف.',
  'Passwords do not match.': 'كلمتا المرور غير متطابقتين.',
  'Enter your email first, then tap “Forgot password”.': 'أدخل بريدك الإلكتروني أولاً، ثم انقر على «نسيت كلمة المرور».',

  // Toasts
  'Bon retour! Welcome back.': 'أهلاً بعودتك! يسعدنا رؤيتك مجدداً.',
  'Bienvenue, {name}! Your account is ready.': 'أهلاً وسهلاً يا {name}! حسابك جاهز.',
  'Signed in with Google': 'تم تسجيل الدخول باستخدام Google',
  'Password reset email sent ✉️': 'تم إرسال رسالة إعادة تعيين كلمة المرور ✉️',

  // Shared auth strings (other screens may use these)
  'Signed in': 'تم تسجيل الدخول',
  'Signed out': 'تم تسجيل الخروج',
  'Welcome back, {name}': 'مرحباً بعودتك، {name}',
  'Something went wrong. Please try again.': 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',

  // ── Service messages (src/services/firebaseApi.js, localApi.js) ──
  'An account with this email already exists.': 'يوجد حساب مسجّل بهذا البريد الإلكتروني بالفعل.',
  'Please enter a valid email address.': 'يرجى إدخال بريد إلكتروني صحيح.',
  'Password should be at least 6 characters.': 'يجب ألا تقل كلمة المرور عن 6 أحرف.',
  'Invalid email or password.': 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
  'No account found with this email.': 'لا يوجد حساب مسجّل بهذا البريد الإلكتروني.',
  'Google sign-in was cancelled.': 'تم إلغاء تسجيل الدخول باستخدام Google.',
  'Too many attempts. Please try again later.': 'محاولات كثيرة جداً. يرجى المحاولة لاحقاً.',
  'Google sign-in needs Firebase. Add your keys to .env to enable it.':
    'يتطلب تسجيل الدخول باستخدام Google خدمة Firebase. أضف مفاتيحك إلى ملف ‎.env لتفعيله.',
  'Password reset emails need Firebase. In demo mode, just create a new account.':
    'تتطلب رسائل إعادة تعيين كلمة المرور خدمة Firebase. في الوضع التجريبي، أنشئ حساباً جديداً فحسب.',

  // Raw Firebase messages that friendlyAuthError passes through unmapped (err.message)
  'Firebase: Error (auth/network-request-failed).': 'تعذّر الاتصال بالشبكة. تحقّق من اتصالك بالإنترنت وحاول مرة أخرى.',
  'Firebase: Error (auth/popup-blocked).': 'حظر المتصفح النافذة المنبثقة. يرجى السماح بالنوافذ المنبثقة والمحاولة مرة أخرى.',
  'Firebase: Error (auth/cancelled-popup-request).': 'تم إلغاء تسجيل الدخول باستخدام Google.',
  'Firebase: Error (auth/user-disabled).': 'تم تعطيل هذا الحساب.',
  'Firebase: Error (auth/missing-password).': 'يرجى إدخال كلمة المرور.',
  'Firebase: Error (auth/operation-not-allowed).': 'طريقة تسجيل الدخول هذه غير مفعّلة.',
  'Firebase: Error (auth/unauthorized-domain).': 'هذا النطاق غير مصرّح له بتسجيل الدخول.',

  // ── Image upload (src/utils/image.js) ──
  'Could not read this image. Try a JPG or PNG.': 'تعذّرت قراءة هذه الصورة. جرّب صورة بصيغة JPG أو PNG.',
  'Please choose an image file.': 'يرجى اختيار ملف صورة.',
  'This image is too large even after compression. Please use a smaller photo.':
    'هذه الصورة كبيرة جداً حتى بعد الضغط. يرجى استخدام صورة أصغر.',
};
