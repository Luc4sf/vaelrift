// Troca os textos da página pelo idioma escolhido: o que a pessoa escolheu antes, ou o primeiro
// do navegador que o site tem, ou inglês. Os textos ficam no textos.js.
(function () {
	var IDIOMAS = ["pt", "en", "es", "fr", "de", "it"];
	var NOMES = { pt: "Português", en: "English", es: "Español", fr: "Français", de: "Deutsch", it: "Italiano" };
	var LANG = { pt: "pt-BR", en: "en", es: "es", fr: "fr", de: "de", it: "it" };
	var raiz = document.documentElement;

	function texto(idioma, chave) {
		var t = TEXTOS[idioma] && TEXTOS[idioma][chave];
		return t !== undefined ? t : TEXTOS.pt[chave];
	}

	function cada(seletor, funcao) {
		var lista = document.querySelectorAll(seletor);
		for (var i = 0; i < lista.length; i++) funcao(lista[i]);
	}

	function usar(idioma) {
		raiz.setAttribute("lang", LANG[idioma]);
		raiz.setAttribute("data-idioma", idioma);
		cada("[data-t]", function (el) { el.textContent = texto(idioma, el.getAttribute("data-t")); });
		cada("[data-t-html]", function (el) { el.innerHTML = texto(idioma, el.getAttribute("data-t-html")); });
		cada("[data-t-alt]", function (el) { el.alt = texto(idioma, el.getAttribute("data-t-alt")); });
		cada("[data-t-rotulo]", function (el) { el.setAttribute("aria-label", texto(idioma, el.getAttribute("data-t-rotulo"))); });
		cada("[data-src]", function (el) { el.src = el.getAttribute("data-src").replace("{idioma}", idioma); });
		cada("[data-priv]", function (el) { el.href = el.getAttribute("data-priv") + "#" + idioma; });
		var titulo = raiz.getAttribute("data-titulo");
		if (titulo) document.title = texto(idioma, titulo);
		var descricao = document.querySelector('meta[name="description"]');
		if (descricao && descricao.getAttribute("data-t-meta")) descricao.content = texto(idioma, descricao.getAttribute("data-t-meta"));
		var escolha = document.getElementById("idioma");
		if (escolha) escolha.value = idioma;
	}

	function inicial() {
		var salvo = null;
		try { salvo = localStorage.getItem("idioma"); } catch (e) {}
		if (IDIOMAS.indexOf(salvo) >= 0) return salvo;
		var navegador = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
		for (var i = 0; i < navegador.length; i++) {
			var codigo = String(navegador[i]).toLowerCase().slice(0, 2);
			if (IDIOMAS.indexOf(codigo) >= 0) return codigo;
		}
		return "en";
	}

	var escolha = document.getElementById("idioma");
	if (escolha) {
		for (var i = 0; i < IDIOMAS.length; i++) {
			var opcao = document.createElement("option");
			opcao.value = IDIOMAS[i];
			opcao.textContent = NOMES[IDIOMAS[i]];
			opcao.lang = LANG[IDIOMAS[i]];
			escolha.appendChild(opcao);
		}
		escolha.addEventListener("change", function () {
			try { localStorage.setItem("idioma", escolha.value); } catch (e) {}
			usar(escolha.value);
		});
	}
	usar(inicial());

	// As setas da galeria passam uma imagem por vez.
	cada("[data-galeria]", function (botao) {
		botao.addEventListener("click", function () {
			var faixa = document.getElementById(botao.getAttribute("data-galeria"));
			var imagem = faixa.querySelector("img");
			var passo = imagem ? imagem.getBoundingClientRect().width + 16 : faixa.clientWidth;
			faixa.scrollBy({ left: botao.getAttribute("data-sentido") === "-1" ? -passo : passo, behavior: "smooth" });
		});
	});
})();
