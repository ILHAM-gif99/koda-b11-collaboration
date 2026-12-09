# McDonald App

This is Command Line Interface app to order food and beverages from McDonald.

Features:

- Lists all menu available
- Pick menu to order
- Cart for bulk order
- Historical Transaction

This app is written using NodeJS.

# PASTIKAN SEBELUM PULL REQUEST

1. Pastikan pekerjaan tidak sedang dilakukan juga oleh orang lain (cek trello).
2. Pastikan folder project sudah yang paling terbaru.
3. Pastikan kodemu jalan di lokal.
4. Gunakan `data/items.js` sebagai satu-satunya sumber data.
5. Gunakan interface readline dari `index.js` saja agar tidak terjadi glitch terminal.

# Fungsi folder

1. index.js

   Merupakan menu utama. Terdapat import modules dan konfigurasi readline, serta pilihan untuk menuju:
   - browse and order
   - shopping cart
   - transaction history
   - exit

2. data/items.js

   Merupakan sumber data utama yang berisi kategori menu, nama makanan/minuman, serta harga masing-masing item.

3. menu/cart.js

   Merupakan file yang menggunakan array-of-object `cartItems` dari `data/items.js`, lalu melakukan update isi array-of-object `historyOrder` dan menampilkannya ke dalam konsol.

4. menu/history.js

   Merupakan file yang menggunakan data `historyOrder` dari `data/items.js`, lalu menampilkannya ke dalam konsol.

5. menu/main.js

   Merupakan file yang menampilkan daftar menu berdasarkan array-of-object `menuCategories` dari `data/items.js`, lalu melakukan pemanggilan `utils/orderMenu.js` dengan mengirimkan data kategori makanan yang dipilih.

6. utils/verification.js

   Merupakan file untuk mengecek apakah input sudah sesuai atau belum. Silakan gunakan ini di setiap pertanyaan readline baru. Jika ada kondisi yang tidak tersedia, silakan tambahkan sebelum pemanggilan fungsi ini.

7. utils/exit.js

   Merupakan file untuk keluar dari flow readline. Panggil fungsi ini hanya jika pengguna memutuskan keluar melalui menu.

8. /utils/orderMenu.js (Dapat disesuaikan)

   Merupakan file untuk melakukan pemesanan makanan. Menerima data kategori makanan yang dipilih dari file `menu/main.js` lalu melakukan update data `cartItems` di `data/items.js`

> **_Jika ada fungsi / file yang belum dicantumkan, silakan lakukan pull request fungsi / file yang bersangkutan._**

> **Agar program berjalan, gunakan fungsi prompt dari index.js yang diterima melalui parameter, jangan buat readline baru.**

```mermaid

flowchart TB

start@{ shape: circle }
displayMenu@{ label: main menu in **index.js** }
input@{ shape: lean-r, label: selected }
toMainMenu@{ shape: diam, label: selected == 1 }
toCart@{ shape: diam, label: selected == 2 }
toHistory@{ shape: diam, label: selected == 3 }
toExit@{ shape: diam, label: selected == 4 }
main@{ label: function at **menu/main.js** }
order@{ label: function to order }
cart@{ label: function at **menu/cart.js** }
history@{ label: function at **menu/history.js** }
exit@{ label: function at **utils/exit.js** }
stop@{ shape: dbl-circ }

start ---> displayMenu ---> input ---> toMainMenu
toMainMenu -- true  --> main
toMainMenu -- false --> toCart
toCart     -- true  --> cart
toCart     -- false --> toHistory
toHistory  -- true  --> history
toHistory  -- false --> toExit
toExit     -- true  --> exit ---> stop
toExit     -- false --> displayMenu

inputCategory@{ shape: lean-r, label: menuCategory }
verification1@{ label: function at **utils/verification.js**}
verification2@{ label: function at **utils/verification.js**}
isRealCategory@{ shape: diam, label: menuCategory == true }

main ---> inputCategory ---> verification1 ---> isRealCategory
isRealCategory -- true  --> order
isRealCategory -- false --> inputCategory

inputMenu@{ shape: lean-r, label: items }
isRealItems@{ shape: diam, label: items == true}
inputAmount@{ shape: lean-r, label: amount }
isRealAmount@{ shape: lean-r, label: amount > 0 }

order ---> inputMenu ---> verification2 ---> isRealItems
isRealItems -- true  --> inputAmount
isRealItems -- false --> inputMenu
inputAmount ---> isRealAmount
isRealAmount -- true  --> cart
isRealAmount -- false  --> inputAmount

cart ---> inputCheckout ---> history ---> displayMenu

```
