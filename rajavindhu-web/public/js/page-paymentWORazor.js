
/* page-payment.js — step 03
   Dynamic GST per product
   OrderId added for RV_SaveOrder
*/
(function () {
    'use strict';


    /* =========================================================
       PAYMENT METHOD
    ========================================================= */

    var opts = Array.prototype.slice.call(
        document.querySelectorAll('.pay-opt')
    );

    var chosen = BV.method();


    function mark(label) {

        opts.forEach(function (o) {

            var lbl = o.querySelector('.lbl');

            if (!lbl) return;

            var on =
                lbl.textContent === label;

            o.classList.toggle(
                'selected',
                on
            );

            o.setAttribute(
                'aria-checked',
                on ? 'true' : 'false'
            );

        });
    }


    mark(chosen);


    /* =========================================================
       PAYMENT METHOD SELECTION
    ========================================================= */

    opts.forEach(function (o) {

        o.addEventListener('click', function () {

            var lbl = o.querySelector('.lbl');

            if (!lbl) return;

            chosen = lbl.textContent;

            BV.setMethod(chosen);

            mark(chosen);

        });

    });


    /* =========================================================
       DELIVERY DETAILS
    ========================================================= */

    var d = BV.delivery();


    var set = function (sel, text) {

        var el = document.querySelector(sel);

        if (
            el &&
            text !== undefined &&
            text !== null
        ) {
            el.textContent = text;
        }

    };


    set(
        '[data-review-name]',
        d.name || 'Not provided'
    );


    set(
        '[data-review-phone]',
        d.phone || ''
    );


    set(
        '[data-review-address]',
        [
            d.address,
            d.city,
            d.pin
        ]
            .filter(Boolean)
            .join(', ') ||
        'No address on file'
    );


    set(
        '[data-review-mode]',
        d.mode ||
        'Insured courier · Free'
    );


    /* =========================================================
       PAYMENT BUTTON
    ========================================================= */

    var payBtn =
        document.querySelector('[data-pay]');


    /* =========================================================
       DISPLAY CART SUMMARY
    ========================================================= */

    BV.paintSummary();


    /* =========================================================
       RATE HOLD
    ========================================================= */

    BV.hold(function () {

        if (payBtn) {

            payBtn.textContent =
                'Refresh rate';

        }

    });


    /* =========================================================
       PAYMENT BUTTON
    ========================================================= */

    if (payBtn) {

        payBtn.addEventListener(
            'click',
            function () {


                /* ---------------------------------------------
                   RATE EXPIRED
                --------------------------------------------- */

                if (BV.holdExpired()) {

                    BV.refreshHold();

                    location.reload();

                    return;
                }


                /* ---------------------------------------------
                   GET CART
                --------------------------------------------- */

                var bag = BV.bag();


                /* ---------------------------------------------
                   EMPTY CART
                --------------------------------------------- */

                if (!bag.length) {

                    location.href =
                        'cart.html';

                    return;
                }


                /* ---------------------------------------------
                   CALCULATE TOTALS
                --------------------------------------------- */

                var t =
                    BV.totals(bag);


                console.log(
                    'Cart before order:',
                    bag
                );

                console.log(
                    'Calculated totals:',
                    t
                );


                /* =================================================
                   CREATE COMPLETE ORDER LINES
                ================================================= */

                var orderLines =
                    bag.map(function (l) {


                        /* -----------------------------------------
                           Quantity
                        ----------------------------------------- */

                        var qty =
                            parseInt(
                                l.qty || 1,
                                10
                            );

                        if (
                            isNaN(qty) ||
                            qty <= 0
                        ) {
                            qty = 1;
                        }


                        /* -----------------------------------------
                           Product Rate
                        ----------------------------------------- */

                        var rate =
                            parseFloat(
                                l.rate || 0
                            );

                        if (isNaN(rate)) {
                            rate = 0;
                        }


                        /* -----------------------------------------
                           Product GST Rate
                        ----------------------------------------- */

                        var gstRate =
                            parseFloat(
                                l.gstRate || 0
                            );

                        if (isNaN(gstRate)) {
                            gstRate = 0;
                        }


                        /* -----------------------------------------
                           Base Amount
                        ----------------------------------------- */

                        var baseAmount =
                            rate * qty;


                        /* -----------------------------------------
                           GST Amount
                        ----------------------------------------- */

                        var gstAmount =
                            baseAmount *
                            gstRate /
                            100;


                        /* -----------------------------------------
                           Final Amount
                        ----------------------------------------- */

                        var finalAmount =
                            baseAmount +
                            gstAmount;


                        console.log(
                            'Order line:',
                            {
                                name: l.name,
                                qty: qty,
                                rate: rate,
                                gstRate: gstRate,
                                baseAmount: baseAmount,
                                gstAmount: gstAmount,
                                finalAmount: finalAmount
                            }
                        );


                        return {

                            /* Product information */

                            productCode:
                                l.productCode ||
                                l.id ||
                                '',

                            itemCode:
                                l.itemCode ||
                                '',

                            name:
                                l.name ||
                                '',


                            /* Quantity */

                            qty:
                                qty,


                            /* Price */

                            rate:
                                rate,


                            /* Dynamic GST */

                            gstRate:
                                gstRate,

                            gstAmount:
                                gstAmount,


                            /* Amount before GST */

                            subtotal:
                                baseAmount,


                            /* Amount including GST */

                            amount:
                                finalAmount
                        };

                    });


                /* =================================================
                   CALCULATE ORDER TOTALS
                ================================================= */

                var orderSubtotal = 0;

                var orderGST = 0;

                var orderTotal = 0;


                orderLines.forEach(function (line) {

                    orderSubtotal +=
                        line.subtotal;

                    orderGST +=
                        line.gstAmount;

                    orderTotal +=
                        line.amount;

                });


                console.log(
                    'Order subtotal:',
                    orderSubtotal
                );

                console.log(
                    'Order GST:',
                    orderGST
                );

                console.log(
                    'Order total:',
                    orderTotal
                );


                /* =================================================
                   GENERATE ORDER ID
                   IMPORTANT:
                   Use the same OrderId throughout the application.
                ================================================= */

                var orderId =
                    'BVJ-' +
                    new Date().getFullYear() +
                    '-' +
                    String(
                        Math.floor(
                            Math.random() *
                            90000
                        ) + 10000
                    );


                console.log(
                    'Generated OrderId:',
                    orderId
                );


                /* =================================================
                   CREATE COMPLETE ORDER
                ================================================= */

                var finalOrder = {

                    /* ---------------------------------------------
                       IMPORTANT ORDER ID
                    --------------------------------------------- */

                    OrderId:
                        orderId,

                    /* Keep existing id for compatibility */

                    id:
                        orderId,


                    placed:
                        new Date().toISOString(),

                    method:
                        chosen,


                    /* ---------------------------------------------
                       CUSTOMER INFORMATION
                    --------------------------------------------- */

                    name:
                        d.name || '',

                    phone:
                        d.phone || '',

                    address:
                        [
                            d.address,
                            d.city,
                            d.pin
                        ]
                            .filter(Boolean)
                            .join(','),

                    mode:
                        d.mode ||
                        'Insured courier · Free',


                    /* ---------------------------------------------
                       COMPLETE PRODUCT LINES
                    --------------------------------------------- */

                    lines:
                        orderLines,


                    /* ---------------------------------------------
                       ORDER AMOUNTS
                    --------------------------------------------- */

                    subtotal:
                        orderSubtotal,

                    gstLabel:
                        'GST',

                    gst:
                        orderGST,

                    total:
                        orderTotal

                };


                /* =================================================
                   SAVE ORDER IN BV
                ================================================= */

                BV.setOrder(finalOrder);


                /* =================================================
                   DEBUG COMPLETE ORDER
                ================================================= */

                console.log(
                    'FINAL ORDER:',
                    BV.order()
                );

                console.log(
                    'FINAL OrderId:',
                    BV.order().OrderId
                );


                /* =================================================
                   GO TO CONFIRMATION
                ================================================= */

                location.href =
                    'confirmation.html';

            }
        );

    }

})();
