import verifyUserInput from "../utils/verification.js";
import { cartItems } from "../data/items.js";
import { menuCategories } from "../data/items.js";

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.name === obj.name);
  if (exist) {
<<<<<<< HEAD
    exist.menu.jumlah += quantity;
    exist.subtotal += quantity * exist.menu.price;
=======
    exist.quantity += quantity;
>>>>>>> 73404cc847121e81d3d195713f9b27408ed89ecc
  } else {
    const newObj = {};
    newObj.menu = obj;
    newObj.jumlah = quantity;
    newObj.subtotal = obj.price * quantity;
    cartItems.push(newObj);
  }
};

const showMenu = (data) => {
  const [categoryMenu] = Object.keys(data);
  const [items] = Object.values(data);
<<<<<<< HEAD

  console.log(`=============== ${categoryName} ===============\n`);
  items.forEach((item, index) => {
    console.log(`${index + 1}. ${item.name} : ${item.price}`);
=======
  console.log(`===============   ${categoryMenu}  ===============\n`);
  items.forEach((item, index) => {
    console.log(
      `${index}.   ${item.name}  : Rp.${item.price.toLocaleString("id-ID")}`,
    );
>>>>>>> 73404cc847121e81d3d195713f9b27408ed89ecc
  });
  console.log("\n=============================================");
  console.log("Ketik 'keluar' untuk kembali ke main menu\n");
  // console.log(items)
};

//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection = async (data, userAnswer) => {
  let show = true;

  while (show) {
    showMenu(data);
    const [item] = Object.values(data);
    const answer = await userAnswer("Pilih menu pilihan anda : ");
<<<<<<< HEAD
    if (answer == "keluar") {
      show = false;
    } else {
      const itemSelect =
        item[verifyUserInput.menuItem(answer, data.length) - 1];
=======
    if (answer === "keluar") {
      show = false;
    } else {
      const itemSelect = item[verifyUserInput.menuItem(answer, data.length)];
>>>>>>> 73404cc847121e81d3d195713f9b27408ed89ecc
      if (itemSelect) {
        const quan = await verifyUserInput.quantiy(userAnswer);
        if (quan) {
          addToCart(itemSelect, quan);
          console.log("Berhasil ditambahkan ke Keranjang");
          const cont = (
            await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ")
          )
            .trim()
            .toLowerCase();
          if (cont === "tidak" || cont === "t") {
            show = false;
          }
        } else {
          console.log("Jumlah tidak valid");
        }
      } else {
        console.log("Pilihan tidak ada!!");
      }
    }
    console.clear();
  }
};

<<<<<<< HEAD
const categories = async (menuCategories, prompt, ask) => {
  let loopCat = true;
  do {
    console.log("\n=== KATEGORI MENU ===");
    menuCategories.forEach((catObj, index) => {
      const catName = Object.keys(catObj)[0];
      console.log(`${index + 1}. ${separateWords(catName)}`);
    });

    const catChoice = Number(await prompt("Pilih kategori (nomor): "));
    const selectedCatObj = menuCategories[catChoice - 1];

    if (selectedCatObj) {
      loopCat = false;
      await menuSelection(selectedCatObj, ask);
    } else {
      console.log("Kategori tidak tersedia!");
    }
  } while (loopCat == true);
=======
const categories = async (data, userAnswer) => {
  let show = true;

  while (show) {
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    data.forEach((data, index) => {
      const [category] = Object.keys(data);
      console.log(`${index}. ${category}`);
    });
    console.log(" │   0. Keluar          │");
    console.log("  ====================== \n");

    const answer = parseInt(await userAnswer("Pilih kategori: "));
    switch (answer) {
      case 1:
        await menuSelection(data[0], userAnswer);
        break;
      case 2:
        await menuSelection(data[1], userAnswer);
        break;
      case 3:
        await menuSelection(data[2], userAnswer);
        break;
      case 4:
        await menuSelection(data[3], userAnswer);
        break;
      case 5:
        await menuSelection(data[4], userAnswer);
        break;
      case 6:
        await menuSelection(data[5], userAnswer);
        break;
      case 7:
        await menuSelection(data[6], userAnswer);
        break;
      case 8:
        await menuSelection(data[7], userAnswer);
        break;
      case 0:
        show = false;
        break;
      default:
        console.log("input tidak diterima");
        break;
    }
  }
>>>>>>> 73404cc847121e81d3d195713f9b27408ed89ecc
};

export { menuSelection, categories };
