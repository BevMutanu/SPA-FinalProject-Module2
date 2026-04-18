let saveFavorite, renderFavorites;

//Mocking localStorage

beforeEach(() => {
    
    //Setting up our Mock DOM
    document.body.innerHTML = `<ul id="favoritesList"></ul>`;
    
    //Resetting local storage and modules before each test
    localStorage.clear();
    jest.resetModules();

    //mock alert to prevent actual pop-ups during tests
    global.alert = jest.fn();

    //Importing the functions after resetting modules to ensure we get fresh instances
    ({ saveFavorite, renderFavorites } = require("./script"));
});


// Test cases for saveFavorite

describe("saveFavorite()", () => {
  test("adds a new word", () => {
    const result = saveFavorite("test");
    expect(result).toContain("test");
  });

  test("prevents duplicates", () => {
    saveFavorite("hello");
    const result = saveFavorite("hello");

    expect(result.filter(w => w === "hello").length).toBe(1);
  });
});


// Test cases for renderFavorites

describe("renderFavorites()", () => {
  test("handles empty list", () => {
    const result = renderFavorites([]);
    expect(result).toBe("No favorites yet");
  });

  test("renders list correctly", () => {
    const result = renderFavorites(["apple", "banana"]);
    expect(result).toContain("apple");
    expect(result).toContain("banana");
  });
});
