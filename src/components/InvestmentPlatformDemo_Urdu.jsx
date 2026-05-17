export default function InvestmentPlatformDemo() {
  const users = [
    { name: 'علی', amount: '$120' },
    { name: 'احمد', amount: '$250' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div></div>

            <button className="bg-black text-white px-6 py-3 rounded-2xl">
              ایڈمن پینل
            </button>
          </div>
          <h1 className="text-4xl font-bold mb-2">ای آئی سرمایہ کاری پلیٹ فارم</h1>
          <p className="text-gray-600">پروفیشنل ای آئی سرمایہ کا��ی ڈیش بورڈ یوزر والٹ، ریفرل سیکشن، ڈپوزٹ اور نکلوانے کے نظام کے ساتھ۔</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-2">اکاؤنٹ بیلنس</h2>
            <p className="text-3xl font-bold">$120.50</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-2">کل ڈپوزٹ</h2>
            <p className="text-3xl font-bold">$300</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-2">کل منافع</h2>
            <p className="text-3xl font-bold">$45</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">ڈپوزٹ کریں</h2>
            <input
              type="number"
              placeholder="رقم درج کریں"
              className="w-full border rounded-xl p-3 mb-4"
            />
            <button className="w-full bg-black text-white py-3 rounded-xl text-lg">
              ابھی ڈپوزٹ کریں
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">نکلوائیں</h2>
            <input
              type="number"
              placeholder="رقم درج کریں"
              className="w-full border rounded-xl p-3 mb-4"
            />
            <button className="w-full bg-black text-white py-3 rounded-xl text-lg">
              نکلوانے کی درخواست دیں
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">ریفرل کمائی</h2>
            <p className="text-4xl font-bold mb-2">$80</p>
            <p className="text-gray-500 mb-4">صارفین کو مدعو کریں اور کمیشن کمائیں۔</p>
            <input
              type="text"
              value="https://myaiinvest.com/ref123"
              readOnly
              className="w-full border rounded-xl p-3"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">سرمایہ کاری کے منصوبے</h2>

            <div className="border rounded-2xl p-4 mb-4">
              <h3 className="text-xl font-semibold">ابتدائی منصوبہ</h3>
              <p className="text-gray-600">ڈپوزٹ: $10 - $100</p>
              <p className="font-bold mt-2">روزانہ منافع: 5%</p>
            </div>

            <div className="border rounded-2xl p-4">
              <h3 className="text-xl font-semibold">وی آئی پی منصوبہ</h3>
              <p className="text-gray-600">ڈپوزٹ: $100 - $1000</p>
              <p className="font-bold mt-2">روزانہ منافع: 10%</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">ایڈمن یوزر درخواستیں</h2>

            <div className="space-y-3 mb-6">
              {users.map((user, index) => (
                <div key={index} className="flex justify-between items-center border rounded-2xl p-4">
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-gray-500">نکلوانے کی درخواست: {user.amount}</p>
                  </div>

                  <div className="flex gap-2">
                    <button className="bg-black text-white px-4 py-2 rounded-xl">منظور کریں</button>
                    <button className="border px-4 py-2 rounded-xl">مسترد کریں</button>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold mb-4">حالیہ لین دین</h2>

            <div className="space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span>ڈپوزٹ</span>
                <span>$50</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>منافع شامل کیا</span>
                <span>$12</span>
              </div>

              <div className="flex justify-between">
                <span>نکلوایا</span>
                <span>$20</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}