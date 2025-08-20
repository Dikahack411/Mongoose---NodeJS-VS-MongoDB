// Middleware to restrict access to working hours (Monday-Friday, 9am-5pm)
"use strict";
const DAYS_ALLOWED = [1, 2, 3, 4, 5]; // Monday to Friday (0=Sunday, 6=Saturday)
const START_HOUR = 9; // 9am
const END_HOUR = 17; // 5pm

module.exports = function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isWeekday = DAYS_ALLOWED.includes(day);
  const isWorkingHour = hour >= START_HOUR && hour < END_HOUR;

  // Allow access only during working hours
  if (isWeekday && isWorkingHour) {
    return next();
  }
  // Render 'closed' view if outside working hours
  return res.status(403).render("closed", {
    pageTitle: "Closed",
    now,
    schedule: "Monday to Friday, from 09:00 to 17:00",
  });
};
