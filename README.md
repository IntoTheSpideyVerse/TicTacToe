# TicTacToe
A two-player Tic Tac Toe game built with HTML, CSS, and JavaScript.


HTML5: Semantic page structure, with buttons used as the game cells.
CSS box model: Every element has content, padding, border, and margin. I reset padding and margin with `* { padding: 0; margin: 0 }` for predictable spacing, and sized the cells with `height` and `width` in `vmin` units.
- Flexbox: Centers the board and wraps the cells into a 3×3 grid using `flex-wrap`, `justify-content`, `align-items`, and `gap`.
- Responsive design: `vh` and `vmin` units scale the board, text, and message with the window size.
- JavaScript (ES6+): DOM selection with `querySelector`, event listeners, arrow functions, the spread operator, and the `every()` method for draw detection.

