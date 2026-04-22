const mongoose = require('mongoose');

db = async () => {
    try {
        // Parametreleri temizledik, async/await yapısına geçtik
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB bağlantısı başarılı.");
    } catch (error) {
        console.error("MongoDB bağlantı hatası:", error.message);
        // Uygulamanın hatalı bir veritabanı bağlantısıyla çalışmaya devam etmesini 
        // istemiyorsanız süreci sonlandırabilirsiniz:
        // process.exit(1);
    }
};


module.exports = db