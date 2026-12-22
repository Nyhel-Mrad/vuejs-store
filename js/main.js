/* ==========================================================================
   APPLICATION VUE.JS — BOUTIQUE DE CHAUSSETTES (VueJS Store)
   --------------------------------------------------------------------------
   Ce fichier contient TOUTE la logique de l'application (le "cerveau").
   Le fichier index.html contient l'affichage (le "corps") et style.css
   contient le design (l'"habillage").

   Vue.js fonctionne avec 3 grands blocs :
     1) data()     -> l'ÉTAT : toutes les données de l'application
     2) methods    -> les ACTIONS : fonctions appelées quand l'utilisateur agit
     3) computed   -> les VALEURS CALCULÉES : se recalculent toutes seules

   Principe clé : la RÉACTIVITÉ.
   Quand une donnée de data() change, Vue met à jour l'écran automatiquement,
   sans qu'on ait à manipuler le DOM à la main (pas de document.getElementById).

   Vue.createApp({...}) crée l'application ; app.mount("#app") la relie
   à la balise <div id="app"> de index.html.
   ========================================================================== */

const app = Vue.createApp({

    /* ======================================================================
       1) DATA : l'état de l'application
       ----------------------------------------------------------------------
       data() est une fonction qui RETOURNE un objet. Chaque propriété est
       une donnée réactive, utilisable dans le HTML avec {{ nom }}.
       (data est une fonction pour que chaque instance ait sa propre copie.)
       ====================================================================== */
    data: function () {
        return {

            /* ---------------- NAVIGATION ----------------
               Il n'y a qu'UNE seule page HTML. On simule plusieurs pages avec
               cette variable : dans index.html, chaque section utilise
               v-if / v-else-if pour ne s'afficher que si currentPage
               correspond. (C'est une "SPA" : Single Page Application.)
               Valeurs possibles : boutique, nouveautes, apropos, contact, panier */
            currentPage: "boutique",

            /* ---------------- PANIER ----------------
               Tableau des lignes d'articles ajoutées par le client.
               Chaque ligne = { id, name, image, price, size, color, quantity }
               Il est vide au départ : [] */
            cart: [],

            /* ---------------- PRODUIT PRINCIPAL (page Boutique) ---------------- */
            brand: "VueJS",                         // Marque affichée au-dessus du titre
            product: "Chaussettes orthopédiques",   // Nom du produit

            // Texte de description affiché sur la fiche produit
            description:
                "Ce sont des chaussettes orthopédiques pensées pour offrir un maintien optimal et un confort toute la journée. " +
                "Leur maille respirante, leurs coutures plates et leur semelle amortissante soulagent les pieds, " +
                "tout en gardant un style unique : chaque chaussette possède un design différent de l'autre.",

            selectedVariant: 0,                     // INDEX de la couleur choisie (0 = première = verte)
            url: "https://vuejs.org/",              // Lien du pied de page (lié avec :href="url")
            inventory: 100,                         // Stock global (déclaré mais non utilisé ici)
            onSale: true,                           // true = produit en promo (affiche badge, ancien prix...)

            // Composition du produit : affichée en liste avec v-for
            details: ["50% coton", "30% laine", "20% polyester"],

            // Variantes (couleurs) du produit. Chacune a son id, son image,
            // son stock (quantity) et ses prix. Si quantity = 0 -> rupture.
            variants: [
                {
                    id: 2001,
                    color: "green",
                    image: "assets/images/socks_green.jpg",
                    quantity: 50,       // 50 en stock -> achetable
                    price: 14.9,
                    oldPrice: 19.9,
                },
                {
                    id: 2002,
                    color: "blue",
                    image: "assets/images/socks_blue.jpg",
                    quantity: 0,        // 0 en stock -> rupture : bouton désactivé + image grisée
                    price: 14.9,
                    oldPrice: 19.9,
                },
            ],

            // Pointures 35 à 48 : Array.from crée un tableau de 14 cases,
            // et chaque case reçoit 35 + son index (0 -> 35, 1 -> 36, ... 13 -> 48).
            sizes: Array.from({ length: 14 }, (_, i) => 35 + i),
            selectedSize: 39,                       // Pointure sélectionnée par défaut

            /* ---------------- PAGE NOUVEAUTÉS ----------------
               Liste des modèles affichés en grille (v-for).
               - filter  : filtre CSS appliqué à l'image (ex. hue-rotate change la teinte)
               - colors  : pastilles de couleur proposées
               - oldPrice: null = pas de promo (le badge "Promo" ne s'affiche pas)
               - selectedSize : pointure choisie via la liste déroulante (39 par défaut)
               - selectedColor n'est PAS déclaré ici : il est créé au premier clic
                 sur une pastille (Vue 3 sait suivre les propriétés ajoutées). */
            newArrivals: [
                {
                    id: 3001,
                    name: "Chaussettes Émeraude",
                    image: "assets/images/socks_green.jpg",
                    filter: "none",
                    colors: ["#10b981", "#065f46"],
                    price: 14.9,
                    oldPrice: 19.9,
                    selectedSize: 39,       // Pointure choisie par défaut (liste déroulante)
                },
                {
                    id: 3002,
                    name: "Chaussettes Océan",
                    image: "assets/images/socks_blue.jpg",
                    filter: "none",
                    colors: ["#3b82f6", "#1e3a8a"],
                    price: 14.9,
                    oldPrice: 19.9,
                    selectedSize: 39,       // Pointure choisie par défaut (liste déroulante)
                },
                {
                    id: 3003,
                    name: "Chaussettes Sunset",
                    image: "assets/images/socks_green.jpg",
                    filter: "hue-rotate(300deg) saturate(1.25)",
                    colors: ["#f97316", "#db2777"],
                    price: 16.9,
                    oldPrice: null,
                    selectedSize: 39,       // Pointure choisie par défaut (liste déroulante)
                },
                {
                    id: 3004,
                    name: "Chaussettes Lavande",
                    image: "assets/images/socks_blue.jpg",
                    filter: "hue-rotate(60deg) saturate(0.9)",
                    colors: ["#8b5cf6", "#c4b5fd"],
                    price: 16.9,
                    oldPrice: 21.9,
                    selectedSize: 39,       // Pointure choisie par défaut (liste déroulante)
                },
                {
                    id: 3005,
                    name: "Chaussettes Citron",
                    image: "assets/images/socks_green.jpg",
                    filter: "hue-rotate(55deg) saturate(1.4)",
                    colors: ["#eab308", "#84cc16"],
                    price: 15.9,
                    oldPrice: null,
                    selectedSize: 39,       // Pointure choisie par défaut (liste déroulante)
                },
                {
                    id: 3006,
                    name: "Chaussettes Corail",
                    image: "assets/images/socks_green.jpg",
                    filter: "hue-rotate(320deg) saturate(1.4)",
                    colors: ["#fb7185", "#f43f5e"],
                    price: 15.9,
                    oldPrice: 18.9,
                    selectedSize: 39,       // Pointure choisie par défaut (liste déroulante)
                },
            ],

            /* ---------------- FORMULAIRE DE CONTACT ----------------
               Chaque champ du formulaire est relié à une propriété par v-model
               (liaison bidirectionnelle : taper dans le champ modifie la donnée,
               et modifier la donnée met à jour le champ). */
            contact: { name: "", email: "", message: "" },
            contactSent: false,     // false = formulaire visible ; true = message de succès visible
            lastContactName: "",    // Garde le nom pour le "Merci {nom}" (car contact est vidé à l'envoi)

            /* ---------------- FORMULAIRE DE COMMANDE (modal) ---------------- */
            checkoutOpen: false,    // true = la fenêtre modal "Finaliser la commande" est affichée
            order: {                // Informations client saisies (liées par v-model)
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                address: "",
                postalCode: "",
                city: "",
                payment: "card",    // Mode de paiement par défaut
            },

            /* ---------------- REÇU DE COMMANDE ----------------
               null = la boîte de confirmation est cachée (v-if="receipt" dans le HTML).
               Après une commande validée, elle contient un "instantané" de la commande :
               articles, informations du client et montants. On fait une copie car le panier
               et le formulaire sont vidés juste après. */
            receipt: null,

            /* ---------------- NOTIFICATION (toast) ---------------- */
            toast: "",              // Texte du message temporaire en bas d'écran ("" = caché)
        };
    },

    /* ======================================================================
       2) METHODS : les actions
       ----------------------------------------------------------------------
       Ce sont des fonctions appelées depuis le HTML avec @click, @submit...
       Dans une méthode, "this" désigne l'application : this.cart, this.order...
       ====================================================================== */
    methods: {

        /* ---------------- NAVIGATION ---------------- */

        // Change de "page" : modifie currentPage (Vue affiche alors la bonne section)
        // puis remonte en haut de l'écran avec un défilement doux.
        goTo(page) {
            this.currentPage = page;
            window.scrollTo({ top: 0, behavior: "smooth" });
        },

        /* ---------------- PANIER : AJOUT ---------------- */

        // Appelée par le bouton "Ajouter au panier" de la fiche produit.
        // Ajoute la couleur + la pointure actuellement choisies.
        addToCart() {
            // Sécurité : si la couleur est en rupture, on arrête tout de suite.
            if (!this.inStock) {
                return;
            }
            // Récupère la variante (couleur) sélectionnée dans le tableau variants.
            const variant = this.variants[this.selectedVariant];
            // Délègue l'ajout réel à addLine (fonction centrale).
            this.addLine({
                id: variant.id,
                name: this.title,           // "title" est une valeur calculée (voir computed)
                image: variant.image,
                price: variant.price,
                size: this.selectedSize,
                color: variant.color,
            });
            this.showToast("Ajouté au panier");
        },

        // Appelée par le bouton "Ajouter" d'une carte de la page Nouveautés.
        // Pointure et couleur = celles choisies sur la carte (couleur par défaut : la 1ère).
        addFromGrid(item) {
            this.addLine({
                id: item.id,
                name: item.name,
                image: item.image,
                price: item.price,
                size: item.selectedSize,    // Pointure choisie dans la carte (au lieu de null)
                color: item.selectedColor || item.colors[0],
            });
            this.showToast(item.name + " (pointure " + item.selectedSize + ") ajouté au panier");
        },

        // Appelée au clic sur une pastille de couleur d'une carte.
        // Mémorise le coloris choisi : le HTML se met à jour (pastille active + calque coloré).
        selectCardColor(item, color) {
            item.selectedColor = color;
        },

        // FONCTION CENTRALE d'ajout au panier (utilisée par addToCart et addFromGrid).
        // Règle : si le même article (même id + même pointure + même couleur) est déjà
        // dans le panier, on augmente sa quantité ; sinon on crée une nouvelle ligne.
        addLine(product) {
            // find() cherche une ligne identique ; renvoie undefined si aucune.
            const existing = this.cart.find(
                (line) =>
                    line.id === product.id &&
                    line.size === product.size &&
                    line.color === product.color
            );
            if (existing) {
                existing.quantity += 1;
            } else {
                // {...product} copie l'objet, et on ajoute quantity: 1.
                this.cart.push({ ...product, quantity: 1 });
            }
        },

        /* ---------------- PANIER : MODIFICATION ---------------- */

        // Bouton "Retirer" de la fiche produit : enlève UNE unité du produit affiché.
        removeFromCart() {
            const variant = this.variants[this.selectedVariant];
            // findIndex renvoie la position de la ligne, ou -1 si elle n'existe pas.
            const index = this.cart.findIndex(
                (line) => line.id === variant.id && line.size === this.selectedSize
            );
            if (index !== -1) {
                this.decreaseQty(index);
            }
        },

        // Bouton "+" dans le panier : augmente la quantité de la ligne n° index.
        increaseQty(index) {
            this.cart[index].quantity += 1;
        },

        // Bouton "−" dans le panier : diminue la quantité ;
        // si elle était à 1, la ligne est supprimée entièrement.
        decreaseQty(index) {
            if (this.cart[index].quantity > 1) {
                this.cart[index].quantity -= 1;
            } else {
                this.removeLine(index);
            }
        },

        // Supprime totalement une ligne du panier (splice retire 1 élément à la position index).
        removeLine(index) {
            this.cart.splice(index, 1);
        },

        /* ---------------- COMMANDE ---------------- */

        // Bouton "Passer commande" : ouvre la fenêtre modal du formulaire client
        // (uniquement si le panier contient quelque chose).
        openCheckout() {
            if (this.cart.length === 0) {
                return;
            }
            this.checkoutOpen = true;
        },

        // Ferme la modal sans commander (croix, fond sombre ou bouton "Annuler").
        closeCheckout() {
            this.checkoutOpen = false;
        },

        // Appelée à l'envoi du formulaire (@submit.prevent). Étapes :
        //   1. vérifier que tous les champs sont remplis
        //   2. vider le panier, fermer la modal, réinitialiser le formulaire
        //   3. afficher un message de confirmation et revenir à la boutique
        confirmOrder() {
            // Liste des champs obligatoires (le mode de paiement a déjà une valeur par défaut).
            const requiredFields = [
                "firstName",
                "lastName",
                "email",
                "phone",
                "address",
                "postalCode",
                "city",
            ];

            // every() renvoie true seulement si TOUS les champs sont non vides.
            // trim() enlève les espaces : "   " compte comme vide.
            const isValid = requiredFields.every(
                (field) => this.order[field].trim() !== ""
            );

            if (!isValid) {
                this.showToast("Merci de remplir tous les champs du formulaire");
                return; // On arrête : la commande n'est pas validée.
            }

            // On garde le prénom AVANT de réinitialiser le formulaire.
            const firstName = this.order.firstName;

            // Noms lisibles des modes de paiement (la valeur stockée est un code : card, paypal...).
            const paymentLabels = {
                card: "Carte bancaire",
                paypal: "PayPal",
                transfer: "Virement bancaire",
            };

            // On construit le REÇU avant de vider le panier : c'est une copie des données
            // (map + {...} créent de nouveaux objets, donc ils ne seront pas effacés).
            this.receipt = {
                number: "CMD-" + Date.now().toString().slice(-6),       // Numéro de commande simple
                date: new Date().toLocaleString("fr-FR"),               // Date et heure de la commande
                customer: { ...this.order, paymentLabel: paymentLabels[this.order.payment] },
                items: this.cart.map((line) => ({ ...line })),          // Copie des articles commandés
                subtotal: this.cartSubtotal,
                discountRate: this.discountRate,
                discountAmount: this.discountAmount,
                shipping: this.shipping,
                total: this.cartTotal,
            };

            this.cart = [];                 // Panier vidé
            this.checkoutOpen = false;      // Modal fermée
            this.resetOrder();              // Formulaire remis à zéro

            this.showToast("Commande confirmée, merci " + firstName + " !");
            this.goTo("boutique");
        },

        // Ferme la boîte de confirmation de commande (bouton "Fermer", croix ou fond sombre).
        closeReceipt() {
            this.receipt = null;
        },

        // Remet tous les champs du formulaire de commande à leur valeur de départ.
        resetOrder() {
            this.order = {
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                address: "",
                postalCode: "",
                city: "",
                payment: "card",
            };
        },

        /* ---------------- COULEUR ET POINTURE (fiche produit) ---------------- */

        // Choisit une couleur (au clic ET au survol de la pastille).
        // Change selectedVariant -> image, prix et stock se mettent à jour (voir computed).
        updateVariant(index) {
            this.selectedVariant = index;
        },

        // Choisit une pointure (le bouton actif change de style grâce à :class).
        selectSize(size) {
            this.selectedSize = size;
        },

        /* ---------------- FORMATAGE ---------------- */

        // Transforme un nombre en prix lisible en euros : 14.9 -> "14,90 €".
        // Intl.NumberFormat est une fonction native de JavaScript (aucune librairie).
        formatPrice(value) {
            return new Intl.NumberFormat("fr-FR", {
                style: "currency",
                currency: "EUR",
            }).format(value);
        },

        /* ---------------- CONTACT ---------------- */

        // Envoi du formulaire de contact (simulation : pas de serveur).
        sendMessage() {
            // Sécurité : un champ vide -> on ne fait rien.
            if (!this.contact.name || !this.contact.email || !this.contact.message) {
                return;
            }
            this.lastContactName = this.contact.name;               // Garde le nom pour le remerciement
            this.contactSent = true;                                // Affiche le message de succès
            this.contact = { name: "", email: "", message: "" };    // Vide le formulaire
        },

        // Bouton "Nouveau message" : réaffiche le formulaire vide.
        resetContact() {
            this.contactSent = false;
            this.lastContactName = "";
        },

        /* ---------------- SWIPER (carrousel de la page Nouveautés) ---------------- */

        // Crée le carrousel Swiper sur la grille des nouveautés.
        // 1 carte par vue sur mobile, 2 sur tablette (>= 601px), 3 sur ordinateur (>= 901px).
        initSwiper() {
            this.destroySwiper(); // Sécurité : jamais deux carrousels en même temps
            this._swiper = new Swiper(".new-swiper", {
                slidesPerView: 1,       // Nombre de cartes visibles (mobile)
                spaceBetween: 26,       // Espace entre les cartes (comme le gap de l'ancienne grille)
                grabCursor: true,       // Curseur "main" : on peut glisser les cartes
                speed: 500,             // Durée de l'animation de glissement (ms)
                pagination: { el: ".new-swiper .swiper-pagination", clickable: true },
                navigation: {
                    nextEl: ".new-swiper .swiper-button-next",
                    prevEl: ".new-swiper .swiper-button-prev",
                },
                breakpoints: {
                    601: { slidesPerView: 2 },
                    901: { slidesPerView: 3 },
                },
            });
        },

        // Détruit le carrousel (libère les écouteurs d'événements) quand on quitte la page.
        destroySwiper() {
            if (this._swiper) {
                this._swiper.destroy(true, true);
                this._swiper = null;
            }
        },

        /* ---------------- NOTIFICATION (toast) ---------------- */

        // Affiche un message temporaire pendant 2,2 secondes.
        showToast(message) {
            this.toast = message;
            // Annule l'ancien minuteur : si on clique vite plusieurs fois,
            // le nouveau message ne disparaît pas trop tôt.
            clearTimeout(this._toastTimer);
            this._toastTimer = setTimeout(() => {
                this.toast = "";    // Message vide -> le toast disparaît (v-if="toast")
            }, 2200);
        },
    },

    /* ======================================================================
       3) COMPUTED : valeurs calculées automatiquement
       ----------------------------------------------------------------------
       Une propriété computed se lit comme une donnée (this.price, {{ price }})
       mais elle est CALCULÉE à partir d'autres données. Vue la recalcule
       uniquement quand ces données changent (mise en cache = performant).
       Différence avec methods : une méthode s'exécute à chaque appel,
       une computed est mémorisée.
       ====================================================================== */
    computed: {

        /* ---------------- FICHE PRODUIT ---------------- */

        // Titre complet : "VueJS Chaussettes orthopédiques".
        title() {
            return this.brand + " " + this.product;
        },

        // Image de la couleur sélectionnée (change quand on clique sur une pastille).
        image() {
            return this.variants[this.selectedVariant].image;
        },

        // true si la couleur sélectionnée a du stock (quantity > 0).
        // Sert à : activer/désactiver "Ajouter au panier", griser l'image, afficher "En stock".
        inStock() {
            return this.variants[this.selectedVariant].quantity > 0;
        },

        // Message de promo sous le prix ("" si le produit n'est pas en promo).
        sale() {
            if (this.onSale) {
                return this.title + " est en vente";
            }
            return "";
        },

        // Prix actuel de la variante choisie.
        price() {
            return this.variants[this.selectedVariant].price;
        },

        // Ancien prix (barré) de la variante choisie.
        oldPrice() {
            return this.variants[this.selectedVariant].oldPrice;
        },

        // Pourcentage de réduction : (1 - nouveau/ancien) x 100, arrondi.
        // Ex : 14,9 / 19,9 -> -25 %. Renvoie 0 s'il n'y a pas de vraie réduction.
        discount() {
            const oldPrice = this.oldPrice;
            if (!oldPrice || oldPrice <= this.price) {
                return 0;
            }
            return Math.round((1 - this.price / oldPrice) * 100);
        },

        /* ---------------- PANIER ---------------- */

        // Nombre total d'articles = somme des quantités (affiché dans le badge du panier).
        // reduce() parcourt le tableau en cumulant : on part de 0 et on ajoute chaque quantité.
        cartCount() {
            return this.cart.reduce((sum, line) => sum + line.quantity, 0);
        },

        // true si le panier est vide (sert à afficher "Votre panier est vide").
        cartIsEmpty() {
            return this.cart.length === 0;
        },

        // Sous-total = somme de (prix x quantité) pour chaque ligne.
        cartSubtotal() {
            return this.cart.reduce(
                (sum, line) => sum + line.price * line.quantity,
                0
            );
        },

        // Frais de livraison : 0 si panier vide ou sous-total >= 49 €, sinon 4,90 €.
        shipping() {
            if (this.cart.length === 0) {
                return 0;
            }
            return this.cartSubtotal >= 49 ? 0 : 4.9;
        },

        // Taux de remise : 10 % (0.10) si le sous-total dépasse 50 €, sinon 0.
        // La remise s'applique sur TOUTE la commande (tous les articles).
        discountRate() {
            return this.cartSubtotal > 50 ? 0.1 : 0;
        },

        // Montant de la remise en euros = sous-total x taux (0 si pas de remise).
        discountAmount() {
            return this.cartSubtotal * this.discountRate;
        },

        // Total à payer = sous-total - remise + livraison.
        cartTotal() {
            return this.cartSubtotal - this.discountAmount + this.shipping;
        },

        // true si le produit affiché (couleur + pointure) est déjà dans le panier.
        // some() renvoie true dès qu'UNE ligne correspond.
        // Sert à désactiver le bouton "Retirer" quand il n'y a rien à retirer.
        currentInCart() {
            const variant = this.variants[this.selectedVariant];
            return this.cart.some(
                (line) => line.id === variant.id && line.size === this.selectedSize
            );
        },
    },

    /* ======================================================================
       4) WATCH : surveille une donnée et réagit quand elle change
       ----------------------------------------------------------------------
       Ici on surveille currentPage : la page Nouveautés n'existe dans le HTML
       que lorsqu'elle est affichée (v-else-if). Swiper doit donc être créé
       quand on y arrive, et détruit quand on la quitte.
       ====================================================================== */
    watch: {
        currentPage(page) {
            if (page === "nouveautes") {
                // $nextTick : on attend que Vue ait fini d'afficher la page avant de créer Swiper.
                this.$nextTick(() => this.initSwiper());
            } else {
                this.destroySwiper();
            }
        },
    },
});

// On "monte" l'application : Vue prend le contrôle de <div id="app"> dans index.html.
// À partir de là, tout ce qui est dans cette div (les {{ }}, v-if, v-for, @click...) est géré par Vue.
const mountedApp = app.mount("#app");