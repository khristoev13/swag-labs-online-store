# [Login] Error messages show the text prefix "Epic sadface: " instead of an emoji

## Summary

Every error message on the Login page starts with the plain-text prefix **"Epic sadface: "** instead of a sad-face emoji. This affects 5 error messages, listed below.

**Environment:** https://www.saucedemo.com

**Precondition:** the user is logged out.

## Steps to reproduce

| #   | Scenario                         | Steps                                                                                                    |
| --- | -------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 1   | Empty username                   | Open the Login page → leave **Username** and **Password** empty → click **Login**                        |
| 2   | Empty password                   | Open the Login page → enter `standard_user` in **Username** → leave **Password** empty → click **Login** |
| 3   | Invalid credentials              | Open the Login page → enter `invalid_user` / `invalid_password` → click **Login**                        |
| 4   | Locked-out user                  | Open the Login page → enter `locked_out_user` / `secret_sauce` → click **Login**                         |
| 5   | Protected page without a session | Open https://www.saucedemo.com/inventory.html directly (user is redirected to the Login page)            |

## Actual result

The error message has the text prefix "Epic sadface: ":

| #   | Displayed message                                                             |
| --- | ----------------------------------------------------------------------------- |
| 1   | `Epic sadface: Username is required`                                          |
| 2   | `Epic sadface: Password is required`                                          |
| 3   | `Epic sadface: Username and password do not match any user in this service`   |
| 4   | `Epic sadface: Sorry, this user has been locked out.`                         |
| 5   | `Epic sadface: You can only access '/inventory.html' when you are logged in.` |

## Expected result

The prefix is a sad-face emoji (e.g. 😞), not the text "Epic sadface: ":

| #   | Expected message                                                   |
| --- | ------------------------------------------------------------------ |
| 1   | `😞 Username is required`                                          |
| 2   | `😞 Password is required`                                          |
| 3   | `😞 Username and password do not match any user in this service`   |
| 4   | `😞 Sorry, this user has been locked out.`                         |
| 5   | `😞 You can only access '/inventory.html' when you are logged in.` |

## Severity

Minor: cosmetic UI text issue; functionality is not affected.

## Priority

Low

## Status

TODO

## Assignee

{responsibleDeveloper}

## Attachment

![Error messages show the text prefix "Epic sadface: " instead of an emoji](https://github.com/khristoev13/swag-labs-online-store/blob/main/bugs/attachments/epic_sadface_prefix_is_displayed_with_error_messages.png)
