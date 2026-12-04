// > 1. Misspell the id in your selector
    // make.js:77 Uncaught TypeError: Cannot set properties of null (setting 'textContent')
    //     at renderSongs (make.js:77:29)
    //     at make.js:93:1
// The selector cant find the id so it becomes null, and you cant set the properties of null which is why
// it gives an error that points to trying to set textContent

// > 2. Delete the `return` from your component function
    // undefinedundefinedundefined
// Having no return makes it so trying to append a song to the song list in render just provides it a object thats not assigned anything, 
// which is why its undefined and not null since null has to be explicitly defined

// > 3. Delete the clearing line from `render`, and call `render()` twice at the bottom
    // My Song List
    // 1 favourites of 3

    // Blue - 12 plays
    // Rush - 40 plays
    // Home - 3 plays
    // Blue - 12 plays
    // Rush - 40 plays
    // Home - 3 plays

// just prints the list twice