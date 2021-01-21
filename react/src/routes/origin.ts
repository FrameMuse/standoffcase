/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Route, view } from "../app/Router"

Route.path("/", view("home"), ["ExactPath"])
Route.path("/case/:caseId", view("case"), ["ExactPath"])
Route.path("/wheel/:wheelId", view("wheel"), ["ExactPath"])
Route.path("/upgrade", view("upgrade"), ["ExactPath"])
Route.path("/contract", view("contract"), ["ExactPath"])
Route.path("/bonuses", view("bonuses"), ["ExactPath"])
Route.path("/profile", view("profile"), ["ExactPath"])
Route.path("/profile/:userId([0-9]+)?", view("profile-another"), ["ExactPath"])
Route.path("/top", view("top"), ["ExactPath"])
Route.path("/support", view("support"))
