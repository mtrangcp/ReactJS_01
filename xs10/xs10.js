const groupString = (arrays) => {
  let result = [];

  arrays.map((el) => {
    let sorted = el.split("").sort().join("");
    let check = false;

    for (let group of result) {
      let item = group[0].split("").sort().join("");
      if (item === sorted) {
        group.push(el);
        check = true;
        break;
      }
    }

    if (!check) {
      result.push([el]);
    }
  });

  return result;
};

const input = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log(groupString(input));
