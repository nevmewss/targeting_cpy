$(window).load(function(){
	if( /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent) ) {
		$('body').addClass('ios');
	} else{
		$('body').addClass('web');
	};
	$('body').removeClass('loaded');

	function anime(anim){
	    var thisTitle = $(this);
	    $(window).scroll(function(event) {
	       var offsetTop = thisTitle.offset().top - $(window).height() - 10;
	      if($(document).scrollTop() > offsetTop ){
	        thisTitle.addClass('fade_in');
	      }
	    });
	}
	function anime2(anim){
	    var thisTitle = $(this);
	    $(window).scroll(function(event) {
	       var offsetTop = thisTitle.offset().top - $(window).height() - 10;
	      if($(document).scrollTop() > offsetTop ){
	        thisTitle.addClass('fade_left');
	      }
	    });
	}
	function anime3(anim){
	    var thisTitle = $(this);
	    $(window).scroll(function(event) {
	       var offsetTop = thisTitle.offset().top - $(window).height() - 10;
	      if($(document).scrollTop() > offsetTop ){
	        thisTitle.addClass('fade_right');
	      }
	    });
	}

	$(".anchor").click(function(e) {
	    e.preventDefault();
	    var aid = $(this).attr("href");
	    $('html,body').animate({scrollTop: $(aid).offset().top},'slow');

	    $('.menu').removeClass('active');
	});

	$('.menu__close').on('click', function(){
		$('.menu').removeClass('active');
	});

	$('.footer__menu, .header__menu').on('click', function(){
		$('.menu').addClass('active');
	});

	$(".animate_fade_in").each(anime);
 	$(".animate_fade_left").each(anime2);
 	$(".animate_fade_right").each(anime3);

 	var windWidth = $(window).width();

 	if(windWidth < 768){
 		$(".banner__leftimg").attr('src', 'img/1screen/bg-mobile.png');
 		$(".portf__bg.blue").attr('data-src', 'img/3screen/bg-1-mob.svg');
 		$(".portf__bg.grey").attr('data-src', 'img/3screen/bg-2-mob.svg');
 		$(".contact__right").attr('src', 'img/11screen/right-mob.png');
 		// $(".contact__right").attr('src', 'img/7screen/case-mob.png');
 		$(".products__rightimage_1").attr('data-src', 'img/4screen/right-1-mob.png');
 		$(".products__rightimage_2").attr('data-src', 'img/4screen/right-2-mob.png');
 		$(".products__rightimage_3").attr('data-src', 'img/4screen/right-3-mob.png');

 		$(".portf__itemleft").each(function(){
 			const numberBox = $(this).find('.portf__numbersmob');
 			numberBox.prepend($(this).find('.portf__numbers'));
 		});
 	}

 	$('.contact__mess').on('click', function(){
 		$(this).addClass('active').siblings().removeClass('active');
 		$('.mess').val($(this).find('span').text());
 	});

 	$(".paybtn").on('click', function(e){
 		e.preventDefault();
		// const title = $(this).attr("data-title");
		// const redirect = $(this).attr("data-href");
		// $(".redirect").val(redirect);
		// $(".formname").val(title);
		$("#popup1").addClass("active");
		$(".overlay").addClass("active");
	});

	$(".overlay").on('click', function(){
		$("#popup1").removeClass("active");
		$(".overlay").removeClass("active");
	});


 	// Quiz

 	$(".calculator__answer").on('click', function(){
 		$(this).closest('.calculator__question').find('.calculator__next').attr('disabled', false);

 		// var aid = $('#calculator__main');
 		// $('html,body').animate({scrollTop: $(aid).offset().top},'slow');
 	});

 	$(".calculator__quesinput").on('input', function(){
 		if(this.value.length > 0){
 			$(this).closest('.calculator__question').find('.calculator__next').attr('disabled', false);
 		} else{
 			$(this).closest('.calculator__question').find('.calculator__next').attr('disabled', true);
 		}
 		
 	});

 	$(".nextQues").on('click', function(){
 		const numberOfQues = $(this).closest('.calculator__question').attr('data-index');
 		const nextQues = +numberOfQues + 1;

 		var aid = $('#calculator__main');
 		$('html,body').animate({scrollTop: $(aid).offset().top - 50},'200');

 		$('.calculator__question[data-index=' + numberOfQues + ']').removeClass('active');
 		setTimeout(function(){
 			$('.calculator__question[data-index=' + nextQues + ']').addClass('active');
 			$('.calculator__tab[data-index=' + nextQues + ']').addClass('active');
 		}, 500);

 	});

 	// Quiz end

 	$(".portf__more a").on('click', function(e){
 		e.preventDefault();
 		$(this).remove();
 		$('.portf__row.hidden').removeClass('hidden');
 	});

 	$('.products__tab').on('click', function(){
 		const currIndex = $(this).attr('data-index');
 		const currBox = $('.products__box[data-index=' + currIndex + ']');

 		$(this).addClass('active').siblings('.products__tab').removeClass('active');

 		$(".products__info, .products__rightimage").removeClass('active');

 		setTimeout(function(){
 			currBox.find('.products__info').addClass('active');
	 		currBox.find('.products__rightimage').addClass('active');
 		}, 500);
	 		
 	});

 	$(".problems__slider").slick({
 		slidesToShow: 1,
 		slidesToScroll: 1,
 		dots: false,
 		infinite: true,
 		responsive: [
		    {
		      breakpoint: 768,
		      settings: {
		        fade: true,
		      }
		    },
		]
 	});

});





