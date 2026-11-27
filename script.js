'use strict';

// 入力欄とUI、食材一覧を取得
const foodNameInput = document.getElementById('foodName');
const foodQuantityInput = document.getElementById('foodQuantity');
const foodDateInput = document.getElementById('foodDate');
const addButton = document.getElementById('addButton');
const foodList = document.getElementById('foodList');
const searchInput = document.getElementById('searchInput');
const foodCategoryInput = document.getElementById('foodCategory');
const categoryFilterInput = document.getElementById('categoryFilter');

// 保存されている食材データを読み込む
const savedFoods = localStorage.getItem('foods');

// 保存データがあれば配列に戻し、なければ空配列にする
let foods = savedFoods ? JSON.parse(savedFoods) : [];

// 食材を保存する関数
function saveFoods() {
  localStorage.setItem('foods', JSON.stringify(foods));
}

// 食材一覧を表示する関数
function displayFoods(searchWord = '') {

  // 一覧を一度空にする
  foodList.innerHTML = '';

  // 検索結果の食材を絞る
const filteredFoods = foods.filter((food) => {

  // 食材名が検索文字に一致するか
  const matchName = food.name.includes(searchWord);

  // カテゴリーが選択内容に一致するか
  const matchCategory =
    categoryFilterInput.value === 'すべて' ||
    food.category === categoryFilterInput.value;

  // 両方の条件を満たした食材だけ表示
  return matchName && matchCategory;
});

  // 絞った食材を一つずつ表示
  filteredFoods.forEach((food) => {

    // 食材情報を表示する要素
    const foodItem = document.createElement('p');

    foodItem.textContent =
  `【${food.category}】${food.name}：${food.quantity}個（賞味期限：${food.date || '未設定'}）`;

    // 削除ボタンの作成
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '削除';

    // 削除ボタンがクリックされたときの処理
    deleteButton.addEventListener('click', () => {

      const index = foods.indexOf(food);
      foods.splice(index, 1);

    // 削除した状態を保存
    saveFoods();

      // 一覧を更新
      displayFoods(searchInput.value);
    });

    // 食材情報と削除ボタンを追加
    foodItem.appendChild(deleteButton);
    foodList.appendChild(foodItem);

  });
}

// 追加ボタンがクリックされたときの処理
addButton.addEventListener('click', () => {

  // 入力された値を取得
  const foodName = foodNameInput.value.trim();
  const foodQuantity = foodQuantityInput.value;
  const foodDate = foodDateInput.value;
  const foodCategory = foodCategoryInput.value;

  // 食材名が入力されているか確認
  if (foodName === '') {
    alert('食材名を入力してください');
    return;
  }

  foods.push({
  name: foodName,
  quantity: foodQuantity,
  date: foodDate,
  category: foodCategory
});

// 食材を保存
saveFoods();

  // 一覧を更新
  displayFoods(searchInput.value);

  // 入力欄を初期状態に戻す
  foodNameInput.value = '';
  foodQuantityInput.value = 1;
  foodDateInput.value = '';

});

// 検索欄に入力されたときの処理
searchInput.addEventListener('input', () => {

  displayFoods(searchInput.value);

});

// カテゴリーが変更されたときの処理
categoryFilterInput.addEventListener('change', () => {

  displayFoods(searchInput.value);

});

// ページを開いたときに保存済みの食材を表示
displayFoods();
