// ==========================================
// 1. محاكاة جلب البيانات من السيرفر (Promises & async/await)
// ==========================================
const fetchProductsFromServer = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "لابتوب Dell", price: 25000, inStock: true },
        { id: 2, name: "ماوس لاسلكي", price: 450, inStock: true },
        { id: 3, name: "شاشة 27 بوصة", price: 8000, inStock: false },
        { id: 4, name: "كيبورد ميكانيكال", price: 1800, inStock: true },
      ]);
    }, 1000); // محاكاة تأخير السيرفر لمدة ثانية واحدة
  });
};

// ==========================================
// 2. الدالة الرئيسية للتطبيق (const & Arrow Function & async/await)
// ==========================================
const runStoreApp = async () => {
  console.log("⏳ جاري تحميل المنتجات من السيرفر...");

  try {
    // انتظار وصول البيانات (await)
    const products = await fetchProductsFromServer();

    // ------------------------------------------
    // 3. إضافة منتج جديد بدون تعديل القائمة الأصلية (Spread Operator ...)
    // ------------------------------------------
    const newProduct = { id: 5, name: "سماعة رأس", price: 1200, inStock: true };
    const allProducts = [...products, newProduct];

    // ------------------------------------------
    // 4. تصفية المنتجات المتاحة في المخزن وسعرها أقل من 5000 (filter)
    // ------------------------------------------
    const affordableAvailableProducts = allProducts.filter(
      (product) => product.inStock === true && product.price < 5000
    );

    // ------------------------------------------
    // 5. استخراج البيانات وتجهيزها للعرض (map + Destructuring)
    // ------------------------------------------
    let totalCost = 0; // استخدمنا let لأن المجموع هيتغير مع كل منتج

    const productCards = affordableAvailableProducts.map((item) => {
      // تفكيك البيانات (Destructuring) بدل كتابة item.name و item.price
      const { name, price } = item;

      // تحديث إجمالي الأسعار
      totalCost += price;

      // إرجاع شكل البطاقة النهائي
      return `🛒 المنتج: ${name} | السعر: ${price} جنيه`;
    });

    // طباعة النتيجة النهائية
    console.log("\n✅ المنتجات المتاحة المناسبة لميزانيتك:");
    console.log(productCards.join("\n"));
    console.log(`\n💰 إجمالي تكلفتهم لو اشتريتهم كلهم: ${totalCost} جنيه`);

  } catch (error) {
    console.log("❌ حدث خطأ أثناء تشغيل المتجر:", error);
  }
};

// تشغيل التطبيق
runStoreApp();