// ====== Higher-order functions ======
export function hasOutOfStock(items) {
  // return Boolean – true om någon produkt är slut i lager
  // använd some()
  return items.some((item) => item.inStock == false);
}

export function allAffordable(items, max) {
  // return Boolean – true om alla produkter har pris <= max
  // använd every()
  return items.every((item) => item.price <= max);
}

export function findByTag(items, tag) {
  // return Object | undefined – den första produkt som innehåller taggen, annars undefined
  // använd find()
  return items.find((item) => item.tags.includes(tag));
}

export function totalPrice(items) {
  // return Number – summan av alla product.price
  // använd reduce()
  return items.reduce((acc, curr) => acc + curr.price, 0);
}

export function sortByName(items, direction = "asc") {
  // return Array – NY array av produkter sorterad på name (asc/desc)
  // använd sort() på en kopia
  if (direction == "asc") {
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
  }
  return [...items].sort((a, b) => b.name.localeCompare(a.name));
}

export function sortByPrice(items, direction = "asc-price") {
  return [...items].sort((a, b) =>
    direction === "asc-price" ? a.price - b.price : b.price - a.price
  );
}

// ====== Regex ======
export function extractHashtags(text) {
  // return Array – alla hashtags i texten, t.ex. ["#chas", "#frontend"]
  // använd regex för att hitta hashtags
  const regex = /#\w+/g;
  return text.match(regex);
}

export function isValidSwedishZip(code) {
  // return Boolean – true om koden är giltigt svenskt postnummer ("12345" eller "123 45")
  // använd regex
  const regex = /^\d{3}\s?\d{2}$/;
  return regex.test(code);
}

export function maskEmails(text) {
  // return String – samma text men med maskerade e-postadresser
  // använd regex för att maskera användardelen (t.ex. u***@chas.se)
  const regex = /\b([a-zA-Z0-9._%+-]+)(?=@)/g;
  return text.replace(regex, (match) => match[0] + "***");
}

// ====== Rekursion ======
export function deepCountTags(items) {
  // return Number – antal taggar totalt, beräknat rekursivt
  if (items.length == 0) {
    return 0;
  }
  let count = 0;

  for (const item of items) {
    count += item.tags.length;
    if (item.items) {
      count += deepCountTags(item.items);
    }
  }
  return count;
}

export function factorial(n) {
  // return Number – n! (fakultet av n), beräknat rekursivt
  if (n == 0) {
    return 1;
  }
  return n * factorial(n - 1);
}

export function findByIdRecursive(items, id) {
  // return Object | undefined – produkten med matchande id, annars undefined
  // sök rekursivt
  if (items.length == 0) {
    return undefined;
  }
  for (const item of items) {
    if (item.id == id) {
      return item;
    }

    if (item.items) {
      const item = findByIdRecursive(item.items, id);
      if (item) {
        return item;
      }
    }
  }
  return undefined;
}

// ====== Functional programming ======
export function setInStock(items, id, value) {
  // return Array – NY array med produkten uppdaterad (pure function)
  return items.map((item) =>
    item.id == id ? { ...item, inStock: value } : item
  );
}

export function curry(fn) {
  // return Function – curried version av en funktion
  return function (a) {
    return function (b) {
      return fn(a, b);
    };
  };
}

export const priceAtMost = (max) => (item) => item.price <= max;
// return Function – en predikatfunktion som kan användas i filter()
