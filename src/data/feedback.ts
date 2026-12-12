/** Positive feedback only. Mistakes get a gentle "try again", never a negative message. */
export const PRAISE = ['Жарайсың!', 'Керемет!', 'Өте жақсы!', 'Дұрыс!', 'Тамаша!', 'Бәрекелді!'];
export const TRY_AGAIN = 'Тағы бір рет байқап көр!';
export const DONE = 'Тамаша! Тапсырманы орындадың!';
export const MODULE_DONE = 'Керемет! Бөлімнің барлық тапсырмасын орындадың!';

export const randomPraise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];
export const GREETING = 'Сәлем! Мен — Барысжан. Бірге ойнап, үйренейік!';
