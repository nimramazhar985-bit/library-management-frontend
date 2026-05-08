$(document).ready(function () {

    $("#searchBook").on("keyup", function () {

        let value = $(this).val().toLowerCase();

        $("#bookTable tr").filter(function () {

            $(this).toggle(
                $(this).text().toLowerCase().indexOf(value) > -1
            );

        });

    });

});