/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Route, view } from "../app/Router"

Route.path("/", view("home"), ["ExactPath"])
Route.path("/case/:caseId", view("case"), ["ExactPath"])
Route.path("/wheel/:wheelId", view("wheel"))
Route.path("/upgrade", view("upgrade"), ["ExactPath"])
Route.path("/contract", view("contract"), ["ExactPath"])
Route.path("/bonuses", view("bonuses"), ["ExactPath"])
Route.path("/top", view("top"))
Route.path("/support", view("support"))
Route.path("/payment", view("payment"))



Route.path("/profile/:userId([0-9]+)", view("profile-another"), ["ExactPath"])
Route.path("/profile", view("profile"))

// Route.path("/battles/:battleId([0-9]+)", view("battle"), ["ExactPath"])
Route.path("/battles/:battleHash", view("battle"))
Route.path("/battles", view("battles"), ["ExactPath"])

Route.path("/terms-contacts", view("terms-contacts"))

// Errors
// Route.path("/errors", view("errors"))
Route.path("", view("errors/404"))


