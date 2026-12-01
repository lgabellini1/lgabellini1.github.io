import '/src/js/jquery-setup.js'
import 'zurb-twentytwenty/js/jquery.twentytwenty.js'
import 'zurb-twentytwenty/js/jquery.event.move.js'
import 'zurb-twentytwenty/css/twentytwenty.css'

$(function(){
    $('.twentytwenty-container').twentytwenty({
        default_offset_pct: 0.7,
        orientation: "horizontal",
        before_label: "Final scene",
        after_label: "Normal map"
    })
})
