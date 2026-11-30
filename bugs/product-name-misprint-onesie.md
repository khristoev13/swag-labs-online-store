# [Catalogue] Misprint in the product name: "Onesie" instead of "One-size"

## Summary
The product with id `2` is shown as **"Sauce Labs Onesie"** instead of **"Sauce Labs One-size"**. The wrong name appears everywhere the product is shown: the Products list, the product details page, the Cart and Checkout.

**Environment:** https://www.saucedemo.com

## Steps to reproduce
1. Open https://www.saucedemo.com
2. Log in with `standard_user` / `secret_sauce`
3. On the **Products** page, find the baby bodysuit product (in current version priced **$7.99**)
4. Observe the name of product
5. Open the product details page (https://www.saucedemo.com/inventory-item.html?id=2) and observe the name
6. Click **Add to cart**, open the **Cart**, and observe the name

## Actual result
The product is named **"Sauce Labs Onesie"** on the Products page, the product details page and in the Cart.

## Expected result
The product is named **"Sauce Labs One-size"** on the Products page, the product details page, in the Cart and in Checkout.

## Severity
Minor: customer-facing text error; buying the product still works.

## Priority
Medium: the misprint shows in the main catalogue and through the whole purchase flow. Name-based sorting (A→Z / Z→A) may also change once the name is fixed.

## Status
TODO

## Assignee
{responsibleDeveloper}

## Attachment
