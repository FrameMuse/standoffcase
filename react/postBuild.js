/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

const fs = require("fs")

/**
 * + Modify lang files
 * + Compile escaped html tags to react objects
 */

function compile() {
  const data = fs.readFileSync("./build/", 'utf-8');
}
