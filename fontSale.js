//Pemodelan Class Font

class Font {
  constructor(name, price, license) {
    this.name = name;
    this.price = price;
    this.license = license;
  }
}

//Pemodelan Inheritance dalam License Font
class License {
  getName() {
    return "Basic";
  }

  canUseForCommercial() {
    return false;
  }
}
class PersonalLicense extends License {
  getName() {
    return "Personal";
  }
}
class CommercialLicense extends License {
  getName() {
    return "Commercial";
  }

  canUseForCommercial() {
    return true;
  }
}

//Pemodelan Keranjang
class Cart {
  constructor() {
    this.items = [];
  }

  add(font) {
    this.items.push(font);
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  listItems() {
    this.items.forEach(f => {
      console.log(`${f.name} - ${f.price}`);
    });
  }
}

//Pemodelan Payment (Abstraction)
class PaymentMethod {
  pay(amount) {
    throw new Error("Method harus di-override");
  }
}
class DanaPayment extends PaymentMethod {
  pay(amount) {
    console.log(`Bayar ${amount} pakai DANA`);
  }
}
class BankTransfer extends PaymentMethod {
  pay(amount) {
    console.log(`Transfer ${amount} via bank`);
  }
}


//Pemodelan Store Sebagai Logic Utama
class FontStore {
  checkout(cart, paymentMethod, isCommercialUse) {
    const total = cart.getTotal();

    console.log("=== Detail Pembelian ===");

    cart.items.forEach(font => {
      // validasi
      if (isCommercialUse && !font.license.canUseForCommercial()) {
        throw new Error(
          `Font ${font.name} tidak boleh untuk komersial`
        );
      }

      // tampilkan detail
      console.log(
        `${font.name} - ${font.price} (${font.license.getName()} License)`
      );
    });

    console.log("------------------------");
    console.log("Total:", total);

    paymentMethod.pay(total);

    console.log("Pembelian berhasil!");
  }
}

//Pembuatan Database Font
const font1 = new Font("Poppins", 100000, new PersonalLicense());
const font2 = new Font("Roboto", 200000, new CommercialLicense());

// masukin ke cart
const cart = new Cart();
cart.add(font1);
cart.add(font2);

cart.listItems(); 
// Poppins - 100000
// Roboto - 200000

// pilih pembayaran
const payment = new DanaPayment();

// checkout
const store = new FontStore();
store.checkout(cart, payment);



