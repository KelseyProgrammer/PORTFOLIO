/*
	Dimension by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body'),
		$wrapper = $('#wrapper'),
		$header = $('#header'),
		$footer = $('#footer'),
		$main = $('#main'),
		$main_articles = $main.children('article');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ '361px',   '480px'  ],
			xxsmall:  [ null,      '360px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Fix: Flexbox min-height bug on IE.
		if (browser.name == 'ie') {

			var flexboxFixTimeoutId;

			$window.on('resize.flexbox-fix', function() {

				clearTimeout(flexboxFixTimeoutId);

				flexboxFixTimeoutId = setTimeout(function() {

					if ($wrapper.prop('scrollHeight') > $window.height())
						$wrapper.css('height', 'auto');
					else
						$wrapper.css('height', '100vh');

				}, 250);

			}).triggerHandler('resize.flexbox-fix');

		}
	// Nav.
		var $nav = $header.children('nav'),
			$nav_li = $nav.find('li');

		// Add "middle" alignment classes if we're dealing with an even number of items.
			if ($nav_li.length % 2 == 0) {

				$nav.addClass('use-middle');
				$nav_li.eq( ($nav_li.length / 2) ).addClass('is-middle');

			}

	// Main.
		var	delay = 325,
			locked = false;

		// Methods.
			$main._show = function(id, initial) {

				var $article = $main_articles.filter('#' + id);

				// No such article? Bail.
					if ($article.length == 0)
						return;

				// Handle lock.

					// Already locked? Speed through "show" steps w/o delays.
						if (locked || (typeof initial != 'undefined' && initial === true)) {

							// Mark as switching.
								$body.addClass('is-switching');

							// Mark as visible.
								$body.addClass('is-article-visible');

							// Deactivate all articles (just in case one's already active).
								$main_articles.removeClass('active');

							// Hide header, footer.
								$header.hide();
								$footer.hide();

							// Show main, article.
								$main.show();
								$article.show();

							// Activate article.
								$article.addClass('active');

							// Unlock.
								locked = false;

							// Unmark as switching.
								setTimeout(function() {
									$body.removeClass('is-switching');
								}, (initial ? 1000 : 0));

							return;

						}

					// Lock.
						locked = true;
	
	
					
				// Article already visible? Just swap articles.
					if ($body.hasClass('is-article-visible')) {

						// Deactivate current article.
							var $currentArticle = $main_articles.filter('.active');

							$currentArticle.removeClass('active');

						// Show article.
							setTimeout(function() {

								// Hide current article.
									$currentArticle.hide();

								// Show article.
									$article.show();

								// Activate article.
									setTimeout(function() {

										$article.addClass('active');

									// Window stuff - only scroll to top if needed
										if (!$body.hasClass('is-preload')) {
											// Only scroll to top if not in preload state
											if (!$body.hasClass('is-preload')) {
												$window.scrollTop(0);
											}
										}
										$window.triggerHandler('resize.flexbox-fix');

										// Unlock.
											setTimeout(function() {
												locked = false;
											}, delay);

									}, 25);

							}, delay);

					}

				// Otherwise, handle as normal.
					else {

						// Mark as visible.
							$body
								.addClass('is-article-visible');

						// Show article.
							setTimeout(function() {

								// Hide header, footer.
									$header.hide();
									$footer.hide();

								// Show main, article.
									$main.show();
									$article.show();

								// Activate article.
									setTimeout(function() {

										$article.addClass('active');

									// Window stuff - only scroll to top if needed
										if (!$body.hasClass('is-preload')) {
											// Only scroll to top if not in preload state
											if (!$body.hasClass('is-preload')) {
												$window.scrollTop(0);
											}
										}
										$window.triggerHandler('resize.flexbox-fix');

										// Unlock.
											setTimeout(function() {
												locked = false;
											}, delay);

									}, 25);

							}, delay);

					}

			};

			$main._hide = function(addState) {

				var $article = $main_articles.filter('.active');

				// Article not visible? Bail.
					if (!$body.hasClass('is-article-visible'))
						return;

				// Add state?
					if (typeof addState != 'undefined'
					&&	addState === true)
						history.pushState(null, null, '#');

				// Handle lock.

					// Already locked? Speed through "hide" steps w/o delays.
						if (locked) {

							// Mark as switching.
								$body.addClass('is-switching');

							// Deactivate article.
								$article.removeClass('active');

							// Hide article, main.
								$article.hide();
								$main.hide();

							// Show footer, header.
								$footer.show();
								$header.show();

							// Unmark as visible.
								$body.removeClass('is-article-visible');

							// Unlock.
								locked = false;

							// Unmark as switching.
								$body.removeClass('is-switching');

									// Window stuff - only scroll to top if needed
										if (!$body.hasClass('is-preload')) {
											// Only scroll to top if not in preload state
											if (!$body.hasClass('is-preload')) {
												$window.scrollTop(0);
											}
										}
										$window.triggerHandler('resize.flexbox-fix');

							return;

						}

					// Lock.
						locked = true;

				// Deactivate article.
					$article.removeClass('active');

				// Hide article.
					setTimeout(function() {

						// Hide article, main.
							$article.hide();
							$main.hide();

						// Show footer, header.
							$footer.show();
							$header.show();

						// Unmark as visible.
							setTimeout(function() {

								$body.removeClass('is-article-visible');

									// Window stuff - only scroll to top if needed
										if (!$body.hasClass('is-preload')) {
											// Only scroll to top if not in preload state
											if (!$body.hasClass('is-preload')) {
												$window.scrollTop(0);
											}
										}
										$window.triggerHandler('resize.flexbox-fix');

								// Unlock.
									setTimeout(function() {
										locked = false;
									}, delay);

							}, 25);

					}, delay);


			};

		// Focus follows the view: heading on open, originating nav link on close.
			var lastArticleId = null,
				baseTitle = document.title,
				baseShow = $main._show,
				baseHide = $main._hide;

			$main._show = function(id, initial) {

				baseShow(id, initial);

				if ($main_articles.filter('#' + id).length == 0)
					return;

				lastArticleId = id;
				document.title = $main_articles.filter('#' + id).children('h2.major').text() + ' \u2014 Christopher Ament';

				setTimeout(function() {
					var heading = $main_articles.filter('#' + id).children('h2.major')[0];
					if (heading) {
						heading.setAttribute('tabindex', '-1');
						heading.focus({ preventScroll: true });
					}
				}, (initial === true ? 150 : delay + 100));

			};

			$main._hide = function(addState) {

				var wasVisible = $body.hasClass('is-article-visible'),
					id = lastArticleId;

				baseHide(addState);

				if (!wasVisible || !id)
					return;

				document.title = baseTitle;

				setTimeout(function() {
					if ($body.hasClass('is-article-visible'))
						return;
					var link = $nav.find('a[href="#' + id + '"]')[0];
					if (link)
						link.focus({ preventScroll: true });
				}, delay + 150);

			};

		// Articles.
			$main_articles.each(function() {

				var $this = $(this);

				// Close.
					$('<button type="button" class="close">Close</button>')
						.appendTo($this)
						.on('click', function() {
							location.hash = '';
						});

				// Second Close at the top, so long views have a near exit.
					$('<button type="button" class="close close-top">Close</button>')
						.insertAfter($this.children('h2.major').first())
						.on('click', function() {
							location.hash = '';
						});

				// Prevent clicks from inside article from bubbling.
					$this.on('click', function(event) {
						event.stopPropagation();
					});

			});

		// Events.
			$body.on('click', function(event) {

				// Article visible? Hide.
					if ($body.hasClass('is-article-visible'))
						$main._hide(true);

			});

			$window.on('keyup', function(event) {

				switch (event.keyCode) {

					case 27:

						// Typing in a field? Leave the view open.
							if ($(event.target).is('input, textarea'))
								break;

						// Article visible? Hide.
							if ($body.hasClass('is-article-visible'))
								$main._hide(true);

						break;

					default:
						break;

				}

			});

			$window.on('hashchange', function(event) {

				// Empty hash?
					if (location.hash == ''
					||	location.hash == '#') {

						// Prevent default.
							event.preventDefault();
							event.stopPropagation();

						// Hide.
							$main._hide();

					}

				// Otherwise, check for a matching article.
					else if ($main_articles.filter(location.hash).length > 0) {

						// Prevent default.
							event.preventDefault();
							event.stopPropagation();

						// Show article.
							$main._show(location.hash.substr(1));

					}

			});
		// Improved scroll behavior - prevent unwanted scrolling
			if ('scrollRestoration' in history)
				history.scrollRestoration = 'manual';
			
			// Prevent automatic scrolling on hash changes
			var preventScroll = false;
			
			$window.on('hashchange', function(event) {
				preventScroll = true;
				setTimeout(function() {
					preventScroll = false;
				}, 100);
			});
			
			// Only scroll to top when explicitly needed
			$window.on('scroll', function() {
				if (preventScroll) {
					return;
				}
			});

		// Initialize.

			// Hide main, articles.
				$main.hide();
				$main_articles.hide();

			// Initial article.
				if (location.hash != ''
				&&	location.hash != '#')
					$window.on('load', function() {
						$main._show(location.hash.substr(1), true);
					});

})(jQuery);