$('#sort').sortable();

$(function(){
    $('#accordian').accordion({
        collapsible: true
    });
});

$(function(){
    $('#tabs').tabs({
        collapsible: true
    });
}); 

$(function(){
    $('#resizableBox').resizable();
});

$(function(){
    $('#draggable').draggable();
    $('#droppable').droppable({
        drop: function(){
            $(this).html('Dropped!');
            $(this).css('background-color', 'green');
        }
    });
});



