// @ts-check

/** Codes are processed in the order they are listed here and the first match is used. */
export const languageCodes: Record<string, string> = {
    'en': 'english',
    'de': 'german',
    'zh_TW': 'chinese_traditional',
    'zh_HK': 'chinese_traditional',
    'zh_HANT': 'chinese_traditional',
    'zh': 'chinese_simplified',
    'fr': 'french',
    'es': 'spanish',
    'pt-br': 'brazilian',
    'ru': 'russian',
    'ko': 'korean',
    'ja': 'japanese',    
    'it': 'italien',    
    'pl': 'polish'
}

/** Matches `navigator.language` against `languageCodes` (first match wins). `undefined` if none match. */
export function detectBrowserLanguage(): string | undefined {
    for (const code in languageCodes) {
        if (navigator.language.startsWith(code)) {
            return languageCodes[code];
        }
    }
    return undefined;
}

export const texts: Record<string, Record<string, string>> = {

    fertility: {
        english: "Required Fertility",
        french: "Fertilité requise",
        polish: "Wymagana żyzność",
        spanish: "Fertilidad requerida",
        italian: "Fertilità richiesta",
        german: "Benötigte Fruchtbarkeit",
        brazilian: "Fertilidade necessária",
        russian: "Требуемое плодородие",
        simplified_chinese: "所需肥力",
        traditional_chinese: "所需肥力",
        japanese: "必要な肥沃度",
        korean: "필요한 토지 비옥도"
    },
    missingFertility: {
        english: "Missing Fertility",
        german: "Fehlende Fruchtbarkeit",
        french: "Fertilité manquante",
        spanish: "Fertilidad faltante",
        italian: "Fertilità mancante",
        brazilian: "Fertilidade ausente",
        russian: "Нет плодородия",
        simplified_chinese: "缺少肥力",
        traditional_chinese: "缺少肥力",
        japanese: "肥沃度なし",
        korean: "비옥도 없음",
        polish: "Brak żyzności"
    },
    islandFertilities: {
        english: "Island Fertilities",
        german: "Insel-Fruchtbarkeiten",
        french: "Fertilités de l'île",
        spanish: "Fertilidades de la isla",
        italian: "Fertilità dell'isola",
        brazilian: "Fertilidades da ilha",
        russian: "Плодородие острова",
        simplified_chinese: "岛屿肥力",
        traditional_chinese: "島嶼肥力",
        japanese: "島の肥沃度",
        korean: "섬 비옥도",
        polish: "Żyzność wyspy"
    },
    availableOnIsland: {
        english: "Available on Island",
        german: "Auf Insel vorhanden",
        french: "Disponible sur l'île",
        spanish: "Disponible en la isla",
        italian: "Disponibile sull'isola",
        brazilian: "Disponível na ilha",
        russian: "Доступно на острове",
        simplified_chinese: "岛上可用",
        traditional_chinese: "島上可用",
        japanese: "島で利用可能",
        korean: "섬에서 사용 가능",
        polish: "Dostępne na wyspie"
    },
    workforce: {
        english: "Required Workforce",
        french: "Main-d'œuvre requise",
        polish: "Wymagana siła robocza",
        spanish: "Mano de obra requerida",
        italian: "Forza lavoro richiesta",
        german: "Benötigte Arbeitskraft",
        brazilian: "Força de trabalho necessária",
        russian: "Требуемая рабочая сила",
        simplified_chinese: "所需劳动力",
        traditional_chinese: "所需勞動力",
        japanese: "必要な労働力",
        korean: "필요한 인력"
    },
    itemsEquipped: {
        "english": "Items Equipped",
        "simplified_chinese": "已装备物品",
        "traditional_chinese": "已裝備物品",
        "italian": "Oggetti in uso",
        "spanish": "Objetos equipados",
        "german": "Ausgerüstete Items",
        "polish": "Przedmioty w użyciu",
        "french": "Objets en stock",
        "korean": "배치한 아이템",
        "japanese": "装備したアイテム",
        "russian": "Используемые предметы",
        "brazilian": "Itens equipados"
    },
    boostOff: {
        "english": "Off",
        "simplified_chinese": "关闭",
        "traditional_chinese": "關閉",
        "italian": "Disattivato",
        "spanish": "Desactivado",
        "german": "Aus",
        "polish": "Wyłączony",
        "french": "Désactivé",
        "korean": "끄기",
        "japanese": "オフ",
        "russian": "Выкл.",
        "brazilian": "Desativado"
    },
    boostBase: {
        "english": "Activated",
        "simplified_chinese": "已激活",
        "traditional_chinese": "已啟用",
        "italian": "Attivato",
        "spanish": "Activado",
        "german": "Aktiviert",
        "polish": "Aktywny",
        "french": "Activé",
        "korean": "활성화",
        "japanese": "有効",
        "russian": "Активно",
        "brazilian": "Ativado"
    },
    boostBoosted: {
        "english": "Boosted",
        "simplified_chinese": "强化",
        "traditional_chinese": "強化",
        "italian": "Potenziato",
        "spanish": "Mejorado",
        "german": "Verstärkt",
        "polish": "Wzmocniony",
        "french": "Amélioré",
        "korean": "강화",
        "japanese": "強化",
        "russian": "Усиленный",
        "brazilian": "Reforçado"
    },
    extraGoods: {
        "english": "Extra Goods",
        "simplified_chinese": "额外货物",
        "traditional_chinese": "額外貨物",
        "italian": "Merci aggiuntive",
        "spanish": "Bienes extra",
        "german": "Zusatzwaren",
        "polish": "Dodatkowe towary",
        "french": "Marchandises supplémentaires",
        "korean": "추가 물품",
        "japanese": "追加品物",
        "russian": "Дополнительные товары",
        "brazilian": "Bens extras"
    },
    "islandEvent": {
        "english": "Island-wide event",
        "german": "Inselweites Ereignis",
        "french": "Événement à l'échelle de l'île",
        "polish": "Wydarzenie na całej wyspie",
        "spanish": "Evento de toda la isla",
        "italian": "Evento sull'intera isola",
        "brazilian": "Evento em toda a ilha",
        "russian": "Событие на острове",
        "simplified_chinese": "全岛事件",
        "traditional_chinese": "全島事件",
        "japanese": "島全体のイベント",
        "korean": "섬 전체 이벤트"
    },
    "sessionEvent": {
        "english": "Session-wide event",
        "german": "Regionsweites Ereignis",
        "french": "Événement à l'échelle de la session",
        "polish": "Wydarzenie dla całej sesji",
        "spanish": "Evento de toda la sesión",
        "italian": "Evento per tutta la sessione",
        "brazilian": "Evento para toda a sessão",
        "russian": "Событие сессии",
        "simplified_chinese": "全区域事件",
        "traditional_chinese": "全區域事件",
        "japanese": "セッション全体のイベント",
        "korean": "세션 전체 이벤트"
    },
    "effectsSearchPlaceholder": {
        "english": "Search effects...",
        "german": "Effekte suchen...",
        "french": "Rechercher des effets...",
        "polish": "Szukaj efektów...",
        "spanish": "Buscar efectos...",
        "italian": "Cerca effetti...",
        "brazilian": "Buscar efeitos...",
        "russian": "Поиск эффектов...",
        "simplified_chinese": "搜索效果...",
        "traditional_chinese": "搜尋效果...",
        "japanese": "効果を検索...",
        "korean": "효과 검색..."
    },
    "effectsFilterAll": {
        "english": "All sources",
        "german": "Alle Quellen",
        "french": "Toutes les sources",
        "polish": "Wszystkie źródła",
        "spanish": "Todas las fuentes",
        "italian": "Tutte le fonti",
        "brazilian": "Todas as fontes",
        "russian": "Все источники",
        "simplified_chinese": "所有来源",
        "traditional_chinese": "所有來源",
        "japanese": "すべてのソース",
        "korean": "모든 출처"
    },
    "devotion": {
        "english": "Devotion",
        "simplified_chinese": "虔诚度",
        "traditional_chinese": "虔誠度",
        "italian": "Devozione",
        "spanish": "Devoción",
        "german": "Hingabe",
        "polish": "Oddanie",
        "french": "Dévotion",
        "korean": "헌신도",
        "japanese": "献身度",
        "russian": "Преданность"
    },

    "milestone": {
        "english": "Milestone",
        "simplified_chinese": "里程碑",
        "traditional_chinese": "里程碑",
        "italian": "Traguardo",
        "spanish": "Hito",
        "german": "Meilenstein",
        "polish": "Kamień milowy",
        "french": "Étape",
        "korean": "이정표",
        "japanese": "マイルストーン",
        "russian": "Этап"
    },
    "devotionRequired": {
        "english": "Devotion Required",
        "simplified_chinese": "需要虔诚度",
        "traditional_chinese": "需要虔誠度",
        "italian": "Devozione Richiesta",
        "spanish": "Devoción Requerida",
        "german": "Benötigte Hingabe",
        "polish": "Wymagane Oddanie",
        "french": "Dévotion Requise",
        "korean": "필요한 헌신도",
        "japanese": "必要な献身度",
        "russian": "Необходимая преданность"
    },
    "scaling": {
        "english": "Scaling",
        "simplified_chinese": "缩放",
        "traditional_chinese": "縮放",
        "italian": "Scala",
        "spanish": "Escala",
        "german": "Skalierung",
        "polish": "Skalowanie",
        "french": "Échelle",
        "korean": "스케일링",
        "japanese": "スケーリング",
        "russian": "Масштабирование"
    },

    "bonusResidents": {
        "simplified_chinese": "额外居民",
        "english": "Bonus Residents",
        "french": "Habitants supplémentaires",
        "german": "Zusätzliche Einwohner",
        //"guid": 22286,
        "italian": "Residenti bonus",
        "japanese": "ボーナス住民",
        "korean": "보너스 주민",
        "polish": "Dodatkowi mieszkańcy",
        "russian": "Дополнительное количество жителей",
        "spanish": "Bonificación de residentes",
        "traditional_chinese": "額外居民"
    },
    "bonusSupply": {
        "simplified_chinese": "额外供给",
        "english": "Bonus Supply",
        "french": "Bonus de ravitaillement",
        "german": "Zusatzversorgung",
        //"guid": 12315,
        "italian": "Bonus offerta",
        "japanese": "ボーナス供給",
        "korean": "보너스 제공",
        "polish": "Dodatkowe zaopatrzenie",
        "russian": "Дополнительное снабжение",
        "spanish": "Bonificación de suministros",
        "traditional_chinese": "額外供給"
    },
    "reduceConsumption": {
        "simplified_chinese": "降低消耗量",
        "english": "Reduce Consumption",
        "french": "Réduire la consommation",
        "german": "Verbrauch reduzieren",
        //"guid": 134956,
        "italian": "Riduci consumo",
        "japanese": "消費量を減らす",
        "korean": "소비 감소",
        "polish": "Zredukuj konsumpcję",
        "russian": "Снижение уровня потребления",
        "spanish": "Reducir consumo",
        "traditional_chinese": "降低消耗量"
    },
    "additionalNeed": {
        "simplified_chinese": "额外需求",
        "english": "Additional Need",
        "french": "Besoin supplémentaire",
        "german": "Zusätzliches Bedürfnis",
        "italian": "Bisogno aggiuntivo",
        "japanese": "追加需要",
        "korean": "추가 요구",
        "polish": "Dodatkowa potrzeba",
        "russian": "Дополнительная потребность",
        "brazilian": "Necessidade adicional",
        "spanish": "Necesidad adicional",
        "traditional_chinese": "額外需求"
    },


    "islands": {
        "english": "Islands",
        "simplified_chinese": "岛屿",
        "traditional_chinese": "島嶼",
        "italian": "Isole",
        "spanish": "Islas",
        "german": "Inseln",
        "polish": "Wyspy",
        "french": "Îles",
        "korean": "섬",
        "japanese": "島",
        "russian": "Острова"
    },
    "deleteAll": {
        "english": "Delete All",
        "simplified_chinese": "删除全部",
        "traditional_chinese": "刪除全部",
        "italian": "Cancella tutto",
        "spanish": "Borrar todo",
        "german": "Alles löschen",
        "polish": "Skasuj wszystko",
        "french": "Supprimer tout",
        "korean": "모두 삭제",
        "japanese": "すべて削除する",
        "russian": "Удалить все"
    },
    requiredNumberOfBuildings: {
        english: "Required Number of Buildings",
        french: "Nombre de bâtiments requis",
        polish: "Wymagana liczba budynków",
        spanish: "Número de edificios requeridos",
        italian: "Numero di edifici richiesti",
        german: "Benötigte Anzahl an Gebäuden",
        brazilian: "Número de edifícios necessários",
        russian: "Требуемое количество зданий",
        simplified_chinese: "所需建筑数量",
        traditional_chinese: "所需建築數量",
        japanese: "必要な建物の数",
        korean: "필요한 건물 수"
    },
    existingNumberOfBuildings: {
        english: "Existing Number of Buildings",
        french: "Nombre de bâtiments existants",
        polish: "Istniejąca liczba budynków",
        spanish: "Número de edificios existentes",
        italian: "Numero di edifici esistenti",
        german: "Vorhandene Anzahl an Gebäuden",
        brazilian: "Número de edifícios existentes",
        russian: "Существующее количество зданий",
        simplified_chinese: "现有建筑数量",
        traditional_chinese: "現有建築數量",
        japanese: "既存の建物の数",
        korean: "현재 건물 수"
    },
    existingNumberOfBuildingsIs: {
        english: "Is:",
        french: "Est :",
        polish: "Jest:",
        spanish: "Es:",
        italian: "È:",
        german: "Ist:",
        brazilian: "É:",
        russian: "Есть:",
        simplified_chinese: "现有：",
        traditional_chinese: "現有：",
        japanese: "現在：",
        korean: "현재:"
    },
    requiredNumberOfBuildingsShort: {
        english: "Required:",
        french: "Requis :",
        polish: "Wymagane:",
        spanish: "Requeridos:",
        italian: "Richiesti:",
        german: "Benötigt:",
        brazilian: "Necessários:",
        russian: "Требуется:",
        simplified_chinese: "所需：",
        traditional_chinese: "所需：",
        japanese: "必要：",
        korean: "필요:"
    },
    requiredNumberOfBuildingsDescription: {
        english: "Required number of buildings to produce consumer products",
        french: "Nombre de bâtiments requis pour produire des biens de consommation",
        polish: "Wymagana liczba budynków do produkcji dóbr konsumpcyjnych",
        spanish: "Número de edificios requeridos para producir bienes de consumo",
        italian: "Numero di edifici richiesti per produrre beni di consumo",
        german: "Benötigte Gebäudeanzahl zur Produktion von Verbrauchsgütern",
        brazilian: "Número de edifícios necessários para produzir bens de consumo",
        russian: "Требуемое количество зданий для производства потребительских товаров",
        simplified_chinese: "生产消费品所需的建筑数量",
        traditional_chinese: "生產消費品所需的建築數量",
        japanese: "消費財を生産するために必要な建物の数",
        korean: "소비재 생산에 필요한 건물 수"
    },
    currentSupplier: {
        english: "Current:",
        french: "Actuel :",
        polish: "Bieżący:",
        spanish: "Actual:",
        italian: "Attuale:",
        german: "Aktuell:",
        brazilian: "Atual:",
        russian: "Текущий:",
        simplified_chinese: "当前：",
        traditional_chinese: "當前：",
        japanese: "現在：",
        korean: "현재:"
    },
    setAsDefault: {
        english: "Obtain goods from",
        french: "Obtenir des marchandises de",
        polish: "Uzyskaj towary od",
        spanish: "Obtener bienes de",
        italian: "Ottieni beni da",
        german: "Ware davon beziehen",
        brazilian: "Obter bens de",
        russian: "Получить товары от",
        simplified_chinese: "从此获取货物",
        traditional_chinese: "從此獲取貨物",
        japanese: "商品の入手元",
        korean: "상품 공급처"
    },
    notObtaining: {
        "english": "Not obtaining",
        "french": "Ne pas obtenir",
        "polish": "Nie pozyskiwać",
        "spanish": "No obtener",
        "italian": "Non ottenere",
        "german": "Nicht beziehen",
        "brazilian": "Não obter",
        "russian": "Не получать",
        "simplified_chinese": "不采购",
        "traditional_chinese": "不採購",
        "japanese": "仕入れない",
        "korean": "조달하지 않음"
    },
    capacityUtilisation: { // of a factory
        english: "Capacity utilisation",
        french: "Utilisation de la capacité",
        polish: "Wykorzystanie mocy produkcyjnych",
        spanish: "Utilización de capacidad",
        italian: "Utilizzo della capacità",
        german: "Auslastung",
        brazilian: "Utilização de capacidade",
        russian: "Использование мощности",
        simplified_chinese: "产能利用率",
        traditional_chinese: "產能利用率",
        japanese: "稼働率",
        korean: "가동률"
    },
    fullyUtilize: { // of a factory
        english: "fully utilise",
        french: "utiliser pleinement",
        polish: "w pełni wykorzystać",
        spanish: "utilizar completamente",
        italian: "utilizzare completamente",
        german: "voll auslasten",
        brazilian: "utilizar totalmente",
        russian: "полностью использовать",
        simplified_chinese: "全力生产",
        traditional_chinese: "全力生產",
        japanese: "完全稼働",
        korean: "전력 가동"
    },
    afterIslandCreation: {
        english: "After creation:",
        french: "Après création :",
        polish: "Po utworzeniu:",
        spanish: "Después de crear:",
        italian: "Dopo la creazione:",
        german: "Nach dem Erstellen:",
        brazilian: "Após criação:",
        russian: "После создания:",
        simplified_chinese: "创建后：",
        traditional_chinese: "創建後：",
        japanese: "作成後：",
        korean: "생성 후:"
    },
    showIslandOnCreation: {
        english: "Display island",
        french: "Afficher l'île",
        polish: "Wyświetl wyspę",
        spanish: "Mostrar isla",
        italian: "Mostra isola",
        german: "Insel anzeigen",
        brazilian: "Exibir ilha",
        russian: "Показать остров",
        simplified_chinese: "显示岛屿",
        traditional_chinese: "顯示島嶼",
        japanese: "島を表示",
        korean: "섬 표시"
    },
    "activateAllNeeds": {
        "english": "Activate all needs",
        "french": "Activer tous les besoins",
        "polish": "Aktywuj wszystkie potrzeby",
        "spanish": "Activar todas las necesidades",
        "italian": "Attiva tutti i bisogni",
        "german": "Alle Bedürfnisse aktivieren",
        "brazilian": "Ativar todas as necessidades",
        "russian": "Активировать все потребности",
        "simplified_chinese": "激活所有需求",
        "traditional_chinese": "激活所有需求",
        "japanese": "すべてのニーズを有効にする",
        "korean": "모든 요구 사항 활성화"

    },
    activateNewDlcNeeds: {
        english: "When activating a new DLC, activate new needs on existing islands.",
        french: "Lors de l'activation d'un nouveau DLC, activer les nouveaux besoins sur les îles existantes.",
        polish: "Podczas aktywacji nowego DLC aktywuj nowe potrzeby na istniejących wyspach.",
        spanish: "Al activar un nuevo DLC, activar las nuevas necesidades en las islas existentes.",
        italian: "Quando si attiva un nuovo DLC, attivare i nuovi bisogni sulle isole esistenti.",
        german: "Beim Aktivieren eines neuen DLCs neue Bedürfnisse auf bestehenden Inseln aktivieren.",
        brazilian: "Ao ativar um novo DLC, ativar as novas necessidades nas ilhas existentes.",
        russian: "При активации нового DLC активировать новые потребности на существующих островах.",
        simplified_chinese: "激活新DLC时，在现有岛屿上激活新需求。",
        traditional_chinese: "啟用新DLC時，在現有島嶼上啟用新需求。",
        japanese: "新しいDLCを有効にする際、既存の島で新しいニーズを有効にする。",
        korean: "새 DLC를 활성화할 때 기존 섬에서 새 요구를 활성화합니다."
    },
    import: { // good is imported on this trade route
        english: "Import",
        french: "Importer",
        polish: "Importuj",
        spanish: "Importar",
        italian: "Importa",
        german: "Importieren",
        brazilian: "Importar",
        russian: "Импорт",
        simplified_chinese: "进口",
        traditional_chinese: "進口",
        japanese: "輸入",
        korean: "수입"
    },
    export: { // good is exported on this trade route
        english: "Export",
        french: "Exporter",
        polish: "Eksportuj",
        spanish: "Exportar",
        italian: "Esporta",
        german: "Exportieren",
        brazilian: "Exportar",
        russian: "Экспорт",
        simplified_chinese: "出口",
        traditional_chinese: "出口",
        japanese: "輸出",
        korean: "수출"
    },
    importDeficit: {
        english: "Import deficit",
        french: "Importer le déficit",
        polish: "Importuj deficyt",
        spanish: "Importar déficit",
        italian: "Importa deficit",
        german: "Defizit importieren",
        brazilian: "Importar déficit",
        russian: "Импортировать дефицит",
        simplified_chinese: "进口赤字",
        traditional_chinese: "進口赤字",
        japanese: "不足分をインポート",
        korean: "적자 수입"
    },
    governorSupply: {
        english: "Governor supply",
        french: "Approvisionnement du gouverneur",
        polish: "Dostawy gubernatora",
        spanish: "Suministro del gobernador",
        italian: "Rifornimento del governatore",
        german: "Statthalter-Lieferung",
        brazilian: "Suprimento do governador",
        russian: "Поставки губернатора",
        simplified_chinese: "总督供应",
        traditional_chinese: "總督供應",
        japanese: "総督からの供給",
        korean: "총독 공급"
    },
    governorSupplyHint: {
        english: "Changing this amount keeps the governor in the export but not its amount.",
        french: "Modifier cette quantité conserve le gouverneur dans l'export, mais pas sa quantité.",
        polish: "Zmiana tej ilości zachowuje gubernatora w eksporcie, ale nie jego ilość.",
        spanish: "Cambiar esta cantidad mantiene al gobernador en la exportación, pero no su cantidad.",
        italian: "Modificando questa quantità il governatore resta nell'esportazione, ma non la sua quantità.",
        german: "Wird diese Menge geändert, bleibt der Statthalter im Export erhalten, nicht aber seine Menge.",
        brazilian: "Alterar esta quantidade mantém o governador na exportação, mas não a sua quantidade.",
        russian: "При изменении этого количества губернатор остаётся в экспорте, но без указанного количества.",
        simplified_chinese: "更改此数量后，导出文件仍保留该总督，但不再包含其数量。",
        traditional_chinese: "更改此數量後，匯出檔案仍保留該總督，但不再包含其數量。",
        japanese: "この量を変更しても、エクスポートには総督が残りますが、その量は含まれません。",
        korean: "이 수량을 변경하면 내보내기에 총독은 유지되지만 수량은 포함되지 않습니다."
    },
    manualProductivity: {
        english: "Manual productivity modifier",
        french: "Modificateur manuel de productivité",
        polish: "Ręczna korekta produktywności",
        spanish: "Modificador manual de productividad",
        italian: "Modificatore manuale di produttività",
        german: "Manueller Produktivitätsmodifikator",
        brazilian: "Modificador manual de produtividade",
        russian: "Ручная поправка производительности",
        simplified_chinese: "手动生产力修正",
        traditional_chinese: "手動生產力修正",
        japanese: "生産性の手動補正",
        korean: "수동 생산성 보정"
    },
    manualProductivityHint: {
        english: "Adds percentage points to this building type on this island. Negative values reduce productivity.",
        french: "Ajoute des points de pourcentage à ce type de bâtiment sur cette île. Les valeurs négatives réduisent la productivité.",
        polish: "Dodaje punkty procentowe do tego typu budynku na tej wyspie. Wartości ujemne zmniejszają produktywność.",
        spanish: "Suma puntos porcentuales a este tipo de edificio en esta isla. Los valores negativos reducen la productividad.",
        italian: "Aggiunge punti percentuali a questo tipo di edificio su questa isola. I valori negativi riducono la produttività.",
        german: "Addiert Prozentpunkte für diesen Gebäudetyp auf dieser Insel. Negative Werte senken die Produktivität.",
        brazilian: "Adiciona pontos percentuais a este tipo de edifício nesta ilha. Valores negativos reduzem a produtividade.",
        russian: "Добавляет процентные пункты этому типу зданий на острове. Отрицательные значения снижают производительность.",
        simplified_chinese: "为本岛此类建筑增加生产力百分点。负值降低生产力。",
        traditional_chinese: "為本島此類建築增加生產力百分點。負值降低生產力。",
        japanese: "この島の同種の建物の生産性にパーセントポイントを加算します。負の値で生産性が低下します。",
        korean: "이 섬의 해당 건물 유형에 생산성 퍼센트포인트를 더합니다. 음수는 생산성을 낮춥니다."
    },
    buffBlockedBy: {
        english: "Blocked by %0",
        french: "Bloqué par %0",
        polish: "Blokowane przez %0",
        spanish: "Bloqueado por %0",
        italian: "Bloccato da %0",
        german: "Blockiert durch %0",
        brazilian: "Bloqueado por %0",
        russian: "Заблокировано: %0",
        simplified_chinese: "被%0阻止",
        traditional_chinese: "被%0阻止",
        japanese: "%0により無効",
        korean: "%0에 의해 차단됨"
    },
    buffPartiallyBlockedBy: {
        english: "Partly blocked by %0",
        french: "Partiellement bloqué par %0",
        polish: "Częściowo blokowane przez %0",
        spanish: "Bloqueado parcialmente por %0",
        italian: "Bloccato parzialmente da %0",
        german: "Teilweise blockiert durch %0",
        brazilian: "Parcialmente bloqueado por %0",
        russian: "Частично заблокировано: %0",
        simplified_chinese: "部分被%0阻止",
        traditional_chinese: "部分被%0阻止",
        japanese: "%0により一部無効",
        korean: "%0에 의해 일부 차단됨"
    },
    extraDemand: {
        english: "Extra demand",
        french: "Demande supplémentaire",
        polish: "Dodatkowe zapotrzebowanie",
        spanish: "Demanda adicional",
        italian: "Domanda aggiuntiva",
        german: "Zusätzlicher Bedarf",
        brazilian: "Demanda adicional",
        russian: "Дополнительный спрос",
        simplified_chinese: "额外需求",
        traditional_chinese: "額外需求",
        japanese: "追加の需要",
        korean: "추가 수요"
    },
    extraDemandHint: {
        english: "Demand without a consumer on this island, such as deliveries to areas of other parties. Set 0 to remove it.",
        french: "Demande sans consommateur sur cette île, par exemple des livraisons vers les zones d'autres parties. Mettez 0 pour la supprimer.",
        polish: "Zapotrzebowanie bez odbiorcy na tej wyspie, na przykład dostawy na obszary innych stron. Ustaw 0, aby je usunąć.",
        spanish: "Demanda sin consumidor en esta isla, como las entregas a zonas de terceros. Pon 0 para eliminarla.",
        italian: "Domanda senza consumatore su quest'isola, ad esempio consegne nelle aree di altre parti. Imposta 0 per rimuoverla.",
        german: "Bedarf ohne Verbraucher auf dieser Insel, etwa Lieferungen in Gebiete anderer Parteien. Mit 0 wird er entfernt.",
        brazilian: "Demanda sem consumidor nesta ilha, como entregas para áreas de terceiros. Defina 0 para removê-la.",
        russian: "Спрос без потребителя на этом острове, например поставки в области других сторон. Установите 0, чтобы убрать его.",
        simplified_chinese: "本岛上没有消费者的需求，例如运往其他势力区域的货物。设为0即可移除。",
        traditional_chinese: "本島上沒有消費者的需求，例如運往其他勢力區域的貨物。設為0即可移除。",
        japanese: "この島に消費者がいない需要です（他勢力のエリアへの配送など）。0にすると削除されます。",
        korean: "이 섬에 소비자가 없는 수요입니다(다른 세력 지역으로의 배송 등). 0으로 설정하면 제거됩니다."
    },
    exportOverproduction: {
        english: "Export overproduction",
        french: "Exporter la surproduction",
        polish: "Eksportuj nadprodukcję",
        spanish: "Exportar sobreproducción",
        italian: "Esporta sovrapproduzione",
        german: "Überproduktion exportieren",
        brazilian: "Exportar superprodução",
        russian: "Экспортировать перепроизводство",
        simplified_chinese: "出口过剩产品",
        traditional_chinese: "出口過剩產品",
        japanese: "過剰生産をエクスポート",
        korean: "과잉 생산 수출"
    },

    islandName: {
        english: "New island name",
        french: "Nom de la nouvelle île",
        polish: "Nazwa nowej wyspy",
        spanish: "Nombre de la nueva isla",
        italian: "Nome della nuova isola",
        german: "Neuer Inselname",
        brazilian: "Nome da nova ilha",
        russian: "Название нового острова",
        simplified_chinese: "新岛屿名称",
        traditional_chinese: "新島嶼名稱",
        japanese: "新しい島の名前",
        korean: "새로운 섬 이름"
    },
    selectedIsland: {
        english: "Selected Island",
        french: "Île sélectionnée",
        polish: "Wybrana wyspa",
        spanish: "Isla seleccionada",
        italian: "Isola selezionata",
        german: "Ausgewählte Insel",
        brazilian: "Ilha selecionada",
        russian: "Выбранный остров",
        simplified_chinese: "岛屿选择",
        traditional_chinese: "島嶼選擇",
        japanese: "選択された島",
        korean: "선택된 섬"
    },
    chooseFactories: {
        english: "Modify Production Chains",
        french: "Modifier les chaînes de production",
        polish: "Modyfikuj łańcuchy produkcyjne",
        spanish: "Modificar cadenas de producción",
        italian: "Modifica catene di produzione",
        german: "Modifiziere Produktionsketten",
        brazilian: "Modificar cadeias de produção",
        russian: "Изменить производственные цепочки",
        simplified_chinese: "修改生产链",
        traditional_chinese: "修改生產鏈",
        japanese: "生産チェーンを変更",
        korean: "생산 체인 수정"
    },
    noFixedFactory: {
        english: "Automatic: same region as consumer",
        french: "Automatique : même région que le consommateur",
        polish: "Automatycznie: ten sam region co konsument",
        spanish: "Automático: misma región que el consumidor",
        italian: "Automatico: stessa regione del consumatore",
        german: "Automatisch: gleichen Region wie Verbraucher",
        brazilian: "Automático: mesma região do consumidor",
        russian: "Автоматически: тот же регион, что и у потребителя",
        simplified_chinese: "自动：与消费者相同的地区",
        traditional_chinese: "自動：與消費者相同的地區",
        japanese: "自動：消費者と同じ地域",
        korean: "자동 : 소비자와 동일한 지역"
    },
    notes: {
        english: "Note",
        french: "Note",
        polish: "Notatka",
        spanish: "Nota",
        italian: "Nota",
        german: "Notizen",
        brazilian: "Nota",
        russian: "Заметка",
        simplified_chinese: "备注",
        traditional_chinese: "備註",
        japanese: "メモ",
        korean: "노트"
    },
    // view mode
    viewMode: {
        english: "View Mode",
        french: "Mode d'affichage",
        polish: "Tryb widoku",
        spanish: "Modo de vista",
        italian: "Modalità di visualizzazione",
        german: "Ansichtsmodus",
        brazilian: "Modo de visualização",
        russian: "Режим просмотра",
        simplified_chinese: "查看模式",
        traditional_chinese: "檢視模式",
        japanese: "表示モード",
        korean: "보기 모드"
    },
    viewStart: {
        english: "Start",
        french: "Démarrer",
        polish: "Start",
        spanish: "Comenzar",
        italian: "Inizio",
        german: "Starten",
        brazilian: "Começar",
        russian: "Начать",
        simplified_chinese: "开始",
        traditional_chinese: "開始",
        japanese: "スタート",
        korean: "시작"
    },
    viewPlan: {
        english: "Plan",
        french: "Planifier",
        polish: "Plan",
        spanish: "Planificar",
        italian: "Piano",
        german: "Planen",
        brazilian: "Planejar",
        russian: "План",
        simplified_chinese: "计划",
        traditional_chinese: "計劃",
        japanese: "プラン",
        korean: "계획"
    },
    viewMaster: {
        english: "Master",
        french: "Maître",
        polish: "Mistrz",
        spanish: "Maestro",
        italian: "Maestro",
        german: "Meistern",
        brazilian: "Mestre",
        russian: "Мастер",
        simplified_chinese: "大师",
        traditional_chinese: "大師",
        japanese: "マスター",
        korean: "마스터"
    },
    viewStartDescription: {
        english: "Start from scratch and progress through the resident tiers.",
        french: "Commencez de zéro et progressez à travers les niveaux de résidents.",
        polish: "Rozpocznij od zera i przejdź przez poziomy mieszkańców.",
        spanish: "Comienza desde cero y progresa a través de los niveles de residentes.",
        italian: "Inizia da zero e progredisci attraverso i livelli di residenti.",
        german: "Beginne von Vorne und schreite durch die Bevölkerungsstufen voran.",
        brazilian: "Comece do zero e progrida através dos níveis de residentes.",
        russian: "Начните с нуля и продвигайтесь через уровни жителей.",
        simplified_chinese: "从头开始并逐步提升居民等级。",
        traditional_chinese: "從頭開始並逐步提升居民等級。",
        japanese: "ゼロから始めて住民のレベルを進めていきます。",
        korean: "처음부터 시작하여 주민 단계를 진행하세요."
    },
    viewPlanDescription: {
        english: "The essential settings and DLCs are enabled to plan islands and huge cities.",
        french: "Les paramètres essentiels et les DLC sont activés pour planifier des îles et d'énormes cités.",
        polish: "Podstawowe ustawienia i DLC są włączone, aby planować wyspy i ogromne miasta.",
        spanish: "Las configuraciones esenciales y los DLC están habilitados para planificar islas y ciudades enormes.",
        italian: "Le impostazioni essenziali e i DLC sono abilitati per pianificare isole e città enormi.",
        german: "Die essentiellen Einstellungen und DLCs sind aktiviert, um Inseln und rießige Städte zu planen.",
        brazilian: "As configurações essenciais e DLCs estão habilitados para planejar ilhas e grandes cidades.",
        russian: "Основные настройки и DLC включены для планирования островов и огромных городов.",
        simplified_chinese: "启用了基本设置和DLC以规划岛屿和巨大城市。",
        traditional_chinese: "啟用了基本設定和DLC以規劃島嶼和巨大城市。",
        japanese: "島や巨大な都市を計画するために、必須の設定とDLCが有効になっています。",
        korean: "섬과 거대한 도시를 계획하기 위해 필수 설정과 DLC가 활성화되어 있습니다."
    },
    viewMasterDescription: {
        english: "All settings and DLCs are enabled.",
        french: "Tous les paramètres et DLC sont activés.",
        polish: "Wszystkie ustawienia i DLC są włączone.",
        spanish: "Todas las configuraciones y DLC están habilitados.",
        italian: "Tutte le impostazioni e i DLC sono abilitati.",
        german: "Alle Einstellungen und DLCs sind aktiviert.",
        brazilian: "Todas as configurações e DLCs estão habilitados.",
        russian: "Все настройки и DLC включены.",
        simplified_chinese: "所有设置和DLC均已启用。",
        traditional_chinese: "所有設定和DLC均已啟用。",
        japanese: "すべての設定とDLCが有効になっています。",
        korean: "모든 설정과 DLC가 활성화되어 있습니다."
    },

    // calculator and server management
    downloadConfig: {
        english: "Import / Export configuration.",
        french: "Importer / Exporter la configuration.",
        polish: "Importuj / Eksportuj konfigurację.",
        spanish: "Importar / Exportar configuración.",
        italian: "Importa / Esporta configurazione.",
        german: "Konfiguration importieren / exportieren.",
        brazilian: "Importar / Exportar configuração.",
        russian: "Импорт / Экспорт конфигурации.",
        simplified_chinese: "导入/导出配置。",
        traditional_chinese: "匯入/匯出配置。",
        japanese: "設定をインポート/エクスポート。",
        korean: "설정 가져오기 / 내보내기"
    },
    downloadExchange: {
        english: "Import / Export exchange file (tool-neutral format).",
        french: "Importer / Exporter un fichier d'échange (format neutre).",
        polish: "Importuj / Eksportuj plik wymiany (format neutralny).",
        spanish: "Importar / Exportar archivo de intercambio (formato neutral).",
        italian: "Importa / Esporta file di scambio (formato neutrale).",
        german: "Austauschdatei importieren / exportieren (werkzeugneutrales Format).",
        brazilian: "Importar / Exportar arquivo de intercâmbio (formato neutro).",
        russian: "Импорт / Экспорт файла обмена (нейтральный формат).",
        simplified_chinese: "导入/导出交换文件（通用格式）。",
        traditional_chinese: "匯入/匯出交換檔案（通用格式）。",
        japanese: "交換ファイルをインポート/エクスポート（共通形式）。",
        korean: "교환 파일 가져오기 / 내보내기 (공용 형식)"
    },
    importExchange: {
        english: "Import exchange file",
        french: "Importer un fichier d'échange",
        polish: "Importuj plik wymiany",
        spanish: "Importar archivo de intercambio",
        italian: "Importa file di scambio",
        german: "Austauschdatei importieren",
        brazilian: "Importar arquivo de intercâmbio",
        russian: "Импортировать файл обмена",
        simplified_chinese: "导入交换文件",
        traditional_chinese: "匯入交換檔案",
        japanese: "交換ファイルをインポート",
        korean: "교환 파일 가져오기"
    },
    exportExchange: {
        english: "Export exchange file",
        french: "Exporter un fichier d'échange",
        polish: "Eksportuj plik wymiany",
        spanish: "Exportar archivo de intercambio",
        italian: "Esporta file di scambio",
        german: "Austauschdatei exportieren",
        brazilian: "Exportar arquivo de intercâmbio",
        russian: "Экспортировать файл обмена",
        simplified_chinese: "导出交换文件",
        traditional_chinese: "匯出交換檔案",
        japanese: "交換ファイルをエクスポート",
        korean: "교환 파일 내보내기"
    },
    exchangeExportReportTitle: {
        english: "Export report",
        french: "Rapport d'exportation",
        polish: "Raport eksportu",
        spanish: "Informe de exportación",
        italian: "Rapporto di esportazione",
        german: "Exportbericht",
        brazilian: "Relatório de exportação",
        russian: "Отчет об экспорте",
        simplified_chinese: "导出报告",
        traditional_chinese: "匯出報告",
        japanese: "エクスポートレポート",
        korean: "내보내기 보고서"
    },
    exchangeClose: {
        english: "Close",
        french: "Fermer",
        polish: "Zamknij",
        spanish: "Cerrar",
        italian: "Chiudi",
        german: "Schließen",
        brazilian: "Fechar",
        russian: "Закрыть",
        simplified_chinese: "关闭",
        traditional_chinese: "關閉",
        japanese: "閉じる",
        korean: "닫기"
    },
    exchangeApproximated: {
        english: "Approximated",
        french: "Approximé",
        polish: "Przybliżone",
        spanish: "Aproximado",
        italian: "Approssimato",
        german: "Angenähert",
        brazilian: "Aproximado",
        russian: "Приблизительно",
        simplified_chinese: "近似处理",
        traditional_chinese: "近似處理",
        japanese: "近似値として処理",
        korean: "근사 처리됨"
    },
    exchangeInvalid: {
        english: "This file cannot be imported. Nothing was changed.",
        french: "Ce fichier ne peut pas être importé. Rien n'a été modifié.",
        polish: "Tego pliku nie można zaimportować. Nic nie zostało zmienione.",
        spanish: "Este archivo no se puede importar. No se cambió nada.",
        italian: "Questo file non può essere importato. Nulla è stato modificato.",
        german: "Diese Datei kann nicht importiert werden. Es wurde nichts geändert.",
        brazilian: "Este arquivo não pode ser importado. Nada foi alterado.",
        russian: "Этот файл невозможно импортировать. Ничего не изменено.",
        simplified_chinese: "无法导入此文件。未做任何更改。",
        traditional_chinese: "無法匯入此檔案。未做任何變更。",
        japanese: "このファイルはインポートできません。何も変更されていません。",
        korean: "이 파일을 가져올 수 없습니다. 아무것도 변경되지 않았습니다."
    },
    exchangeExported: {
        english: "Exchange file exported.",
        french: "Fichier d'échange exporté.",
        polish: "Plik wymiany został wyeksportowany.",
        spanish: "Archivo de intercambio exportado.",
        italian: "File di scambio esportato.",
        german: "Austauschdatei exportiert.",
        brazilian: "Arquivo de intercâmbio exportado.",
        russian: "Файл обмена экспортирован.",
        simplified_chinese: "交换文件已导出。",
        traditional_chinese: "交換檔案已匯出。",
        japanese: "交換ファイルをエクスポートしました。",
        korean: "교환 파일을 내보냈습니다."
    },
    importScopeIslands: {
        english: "Islands",
        french: "Îles",
        polish: "Wyspy",
        spanish: "Islas",
        italian: "Isole",
        german: "Inseln",
        brazilian: "Ilhas",
        russian: "Острова",
        simplified_chinese: "岛屿",
        traditional_chinese: "島嶼",
        japanese: "島",
        korean: "섬"
    },
    importScopeResidences: {
        english: "Residences",
        french: "Résidences",
        polish: "Domy mieszkalne",
        spanish: "Residencias",
        italian: "Residenze",
        german: "Wohnhäuser",
        brazilian: "Residências",
        russian: "Жилые дома",
        simplified_chinese: "住宅",
        traditional_chinese: "住宅",
        japanese: "住居",
        korean: "주거지"
    },
    importScopeProduction: {
        english: "Production buildings",
        french: "Bâtiments de production",
        polish: "Budynki produkcyjne",
        spanish: "Edificios de producción",
        italian: "Edifici di produzione",
        german: "Produktionsgebäude",
        brazilian: "Edifícios de produção",
        russian: "Производственные здания",
        simplified_chinese: "生产建筑",
        traditional_chinese: "生產建築",
        japanese: "生産施設",
        korean: "생산 건물"
    },
    importScopeTrade: {
        english: "Trade routes and suppliers",
        french: "Routes commerciales et sources d'approvisionnement",
        polish: "Szlaki handlowe i źródła zaopatrzenia",
        spanish: "Rutas comerciales y fuentes de suministro",
        italian: "Rotte commerciali e fonti di approvvigionamento",
        german: "Handelsrouten und Bezugsquellen",
        brazilian: "Rotas comerciais e fontes de abastecimento",
        russian: "Торговые маршруты и источники поставок",
        simplified_chinese: "贸易路线和货源",
        traditional_chinese: "貿易路線與貨源",
        japanese: "交易路と供給元",
        korean: "무역 경로 및 공급처"
    },
    importScopeModifiers: {
        english: "Modifiers",
        french: "Modificateurs",
        polish: "Modyfikatory",
        spanish: "Modificadores",
        italian: "Modificatori",
        german: "Modifikatoren",
        brazilian: "Modificadores",
        russian: "Модификаторы",
        simplified_chinese: "加成",
        traditional_chinese: "加成",
        japanese: "修正効果",
        korean: "보정 효과"
    },
    importKeepIslands: {
        english: "Keep my other islands",
        french: "Conserver mes autres îles",
        polish: "Zachowaj moje pozostałe wyspy",
        spanish: "Conservar mis otras islas",
        italian: "Mantieni le mie altre isole",
        german: "Meine anderen Inseln behalten",
        brazilian: "Manter minhas outras ilhas",
        russian: "Сохранить мои остальные острова",
        simplified_chinese: "保留我的其他岛屿",
        traditional_chinese: "保留我的其他島嶼",
        japanese: "ほかの島を残す",
        korean: "다른 섬 유지"
    },
    importKeepRoutes: {
        english: "Keep my other routes",
        french: "Conserver mes autres routes",
        polish: "Zachowaj moje pozostałe szlaki",
        spanish: "Conservar mis otras rutas",
        italian: "Mantieni le mie altre rotte",
        german: "Meine anderen Routen behalten",
        brazilian: "Manter minhas outras rotas",
        russian: "Сохранить мои остальные маршруты",
        simplified_chinese: "保留我的其他路线",
        traditional_chinese: "保留我的其他路線",
        japanese: "ほかの交易路を残す",
        korean: "다른 경로 유지"
    },
    importRecalcRoutes: {
        english: "Re-calculate routes from savegame data",
        french: "Recalculer les routes à partir des données de sauvegarde",
        polish: "Przelicz szlaki na podstawie danych zapisu gry",
        spanish: "Recalcular rutas a partir de los datos de la partida guardada",
        italian: "Ricalcola le rotte dai dati del salvataggio",
        german: "Routen aus Spielstanddaten neu berechnen",
        brazilian: "Recalcular rotas a partir dos dados do jogo salvo",
        russian: "Пересчитать маршруты по данным сохранения",
        simplified_chinese: "根据存档数据重新计算路线",
        traditional_chinese: "根據存檔資料重新計算路線",
        japanese: "セーブデータから交易路を再計算",
        korean: "저장 데이터로 경로 다시 계산"
    },
    importWillReplace: {
        english: "This import replaces:",
        french: "Cet import remplace :",
        polish: "Ten import zastępuje:",
        spanish: "Esta importación reemplaza:",
        italian: "Questa importazione sostituisce:",
        german: "Dieser Import ersetzt:",
        brazilian: "Esta importação substitui:",
        russian: "Этот импорт заменяет:",
        simplified_chinese: "此次导入将替换：",
        traditional_chinese: "此次匯入將取代：",
        japanese: "このインポートで置き換えるもの:",
        korean: "이 가져오기가 교체하는 항목:"
    },
    importWillMerge: {
        english: "Merged with your own entries:",
        french: "Fusionné avec vos propres entrées :",
        polish: "Połączone z Twoimi wpisami:",
        spanish: "Combinado con tus propias entradas:",
        italian: "Unito alle tue voci:",
        german: "Mit deinen eigenen Einträgen zusammengeführt:",
        brazilian: "Mesclado com suas próprias entradas:",
        russian: "Объединяется с вашими записями:",
        simplified_chinese: "与您自己的条目合并：",
        traditional_chinese: "與您自己的項目合併：",
        japanese: "自分のデータと統合:",
        korean: "내 항목과 병합:"
    },
    importLeavesAlone: {
        english: "Left unchanged:",
        french: "Laissé inchangé :",
        polish: "Bez zmian:",
        spanish: "Sin cambios:",
        italian: "Lasciato invariato:",
        german: "Bleibt unverändert:",
        brazilian: "Permanece inalterado:",
        russian: "Остаётся без изменений:",
        simplified_chinese: "保持不变：",
        traditional_chinese: "保持不變：",
        japanese: "変更なし:",
        korean: "변경되지 않음:"
    },
    importUndo: {
        english: "Undo import. Everything changed since then is lost.",
        french: "Annuler l'import. Tout ce qui a été modifié depuis est perdu.",
        polish: "Cofnij import. Wszystkie zmiany wprowadzone od tego czasu zostaną utracone.",
        spanish: "Deshacer la importación. Se pierde todo lo cambiado desde entonces.",
        italian: "Annulla l'importazione. Tutto ciò che è stato modificato da allora andrà perso.",
        german: "Import rückgängig machen. Alles, was seitdem geändert wurde, geht verloren.",
        brazilian: "Desfazer a importação. Tudo o que foi alterado desde então será perdido.",
        russian: "Отменить импорт. Всё, что изменено с тех пор, будет потеряно.",
        simplified_chinese: "撤销导入。此后所做的所有更改都将丢失。",
        traditional_chinese: "復原匯入。此後所做的所有變更都將遺失。",
        japanese: "インポートを元に戻す。それ以降の変更はすべて失われます。",
        korean: "가져오기 되돌리기. 그 이후에 변경한 모든 내용이 사라집니다."
    },
    volcanoLevel: { // level selector of the volcano effects (Obsidian Gathering, Obsidian Mining, Fertile Soil), settings dialog
        english: "Volcano level",
        french: "Niveau du volcan",
        polish: "Poziom wulkanu",
        spanish: "Nivel del volcán",
        italian: "Livello del vulcano",
        german: "Vulkanstufe",
        brazilian: "Nível do vulcão",
        russian: "Уровень вулкана",
        simplified_chinese: "火山等级",
        traditional_chinese: "火山等級",
        japanese: "火山レベル",
        korean: "화산 단계"
    },
    volcanoLevelDiffers: {
        english: "The volcano effects differ. Pick a level to set all unlocked effects; locked effects stay at 0.",
        french: "Les effets du volcan diffèrent. Choisissez un niveau pour tous les effets débloqués ; les effets verrouillés restent à 0.",
        polish: "Efekty wulkanu różnią się. Wybierz poziom dla wszystkich odblokowanych efektów; zablokowane efekty pozostają na 0.",
        spanish: "Los efectos del volcán difieren. Elige un nivel para todos los efectos desbloqueados; los bloqueados se quedan en 0.",
        italian: "Gli effetti del vulcano differiscono. Scegli un livello per tutti gli effetti sbloccati; quelli bloccati restano a 0.",
        german: "Die Vulkaneffekte unterscheiden sich. Wähle eine Stufe für alle freigeschalteten Effekte; gesperrte Effekte bleiben bei 0.",
        brazilian: "Os efeitos do vulcão diferem. Escolha um nível para todos os efeitos desbloqueados; os bloqueados permanecem em 0.",
        russian: "Эффекты вулкана различаются. Выберите уровень для всех разблокированных эффектов; заблокированные остаются на 0.",
        simplified_chinese: "火山效果各不相同。选择一个等级以应用于所有已解锁的效果；未解锁的效果保持为0。",
        traditional_chinese: "火山效果各不相同。選擇一個等級以套用於所有已解鎖的效果；未解鎖的效果維持為0。",
        japanese: "火山の効果が揃っていません。レベルを選ぶと、解放済みの全効果に適用されます。未解放の効果は0のままです。",
        korean: "화산 효과가 서로 다릅니다. 단계를 고르면 해제된 모든 효과에 적용되며, 잠긴 효과는 0으로 유지됩니다."
    },
    downloadCalculator: {
        english: "Download the calculator (source code of this website) to run it locally. To do so, extract the archive and double click index.html.",
        french: "Téléchargez le calculateur (code source de ce site) pour l'exécuter localement. Pour ce faire, extrayez l'archive et double-cliquez sur index.html.",
        polish: "Pobierz kalkulator (kod źródłowy tej witryny), aby uruchomić go lokalnie. W tym celu rozpakuj archiwum i kliknij dwukrotnie index.html.",
        spanish: "Descarga la calculadora (código fuente de este sitio web) para ejecutarla localmente. Para hacerlo, extrae el archivo y haz doble clic en index.html.",
        italian: "Scarica il calcolatore (codice sorgente di questo sito) per eseguirlo localmente. Per farlo, estrai l'archivio e fai doppio clic su index.html.",
        german: "Lade den Warenrechner (Quellcode dieser Seite) herunter, um ihn lokal auszuführen. Zum Ausführen, extrahiere das Archiv und doppelklicke auf index.html.",
        brazilian: "Baixe a calculadora (código-fonte deste site) para executá-la localmente. Para fazer isso, extraia o arquivo e clique duas vezes em index.html.",
        russian: "Загрузите калькулятор (исходный код этого сайта), чтобы запустить его локально. Для этого извлеките архив и дважды щелкните index.html.",
        simplified_chinese: "下载计算器（本网站的源代码）以在本地运行。为此，请解压存档并双击index.html。",
        traditional_chinese: "下載計算器（本網站的原始碼）以在本地執行。為此，請解壓縮檔案並雙擊index.html。",
        japanese: "計算機（このウェブサイトのソースコード）をダウンロードしてローカルで実行します。そのためには、アーカイブを解凍してindex.htmlをダブルクリックしてください。",
        korean: "Anno 계산기 (이 웹 사이트의 소스 코드)를 다운로드 하여 로컬로 실행 하십시오. 압축을 풀고 index.html 실행 하십시오."
    },
    calculatorUpdate: {
        english: "A new calculator version is available. Click the download button.",
        french: "Une nouvelle version du calculateur est disponible. Cliquez sur le bouton de téléchargement.",
        polish: "Dostępna jest nowa wersja kalkulatora. Kliknij przycisk pobierania.",
        spanish: "Hay una nueva versión de la calculadora disponible. Haga clic en el botón de descarga.",
        italian: "È disponibile una nuova versione del calcolatore. Fai clic sul pulsante di download.",
        german: "Eine neue Version des Warenrechners ist verfügbar. Klicke auf den Downloadbutton.",
        brazilian: "Uma nova versão da calculadora está disponível. Clique no botão de download.",
        russian: "Доступна новая версия калькулятора. Нажмите кнопку загрузки.",
        simplified_chinese: "新版本计算器已推出。点击下载按钮。",
        traditional_chinese: "新版本計算器已推出。點擊下載按鈕。",
        japanese: "新しいバージョンの計算機が利用可能です。ダウンロードボタンをクリックしてください。",
        korean: "새로운  117 계산기 버전이 제공됩니다. 다운로드 버튼을 클릭하십시오."
    },
    newFeature: {
        english: "Manual productivity modifier, extra demand per good, granary bonuses no longer stack, fixes for exchange file import."
    },
    helpContent: {
        brazilian: `<h5>Uso e Estrutura</h5>
<p>Digite o número atual de residências por nível na linha superior. As cadeias de produção serão atualizadas automaticamente ao sair do campo de entrada. Apenas os bens necessários são exibidos.</p>
<p>A letra entre colchetes antes do nome do residente é a <b>tecla de atalho</b> para focar no campo de entrada. Lá, é possível usar as setas do teclado para aumentar ou diminuir o número.</p><br/>
<p>A linha abaixo exibe a <b>força de trabalho</b> necessária para operar todos os edifícios (arredondada para a próxima fábrica completa).</p><br/>
<p>Depois segue uma <b>visão geral dos bens necessários</b>. Clicando no título, cada seção pode ser recolhida.</p><br/>
<p>Cada cartão exibe o nome do bem, seu ícone, o número de edifícios construídos/necessários e a taxa de produção em toneladas por minuto. O número de edifícios tem, se ativado, duas casas decimais para mostrar diretamente a quantidade de capacidades excedentes. A parte inferior do cartão exibe a <b>produção da fábrica</b> (que é gerada no armazém de saída da fábrica mais bens excedentes).</p>
<p>Como os <b>materiais de construção</b> compartilham bens intermediários com consumíveis, eles são listados explicitamente (diferentemente dos calculadores de Annos anteriores) para planejar melhor a produção de minas. O número de fábricas deve ser inserido manualmente.</p><br/>

<h5>Configuração de População</h5>
<p>O botão no canto superior esquerdo dos níveis de população abre um menu dedicado. Os residentes são calculados automaticamente com base no número de residências, efeitos de consumo e necessidades atendidas.</p>
<p>As necessidades agrupadas por categoria estão abaixo dos residentes. A caixa de seleção ao lado do bem (des)bloqueia a necessidade. Clicar na caixa de seleção ao lado do título (des)marca toda a categoria. O ícone do mercado abre a visão geral da cadeia de produção.</p><br/>

<h5>Configurações Globais</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>Os botões à direita da barra de navegação servem para gerenciar a calculadora. Eles alternam o modo escuro, abrem configurações, mostram a ajuda ou abrem o diálogo de download. O idioma e a quantidade de informações exibidas podem ser ajustados nas configurações. Na <b>área de download</b> é possível importar e exportar a <b>configuração</b> (configurações, ilhas, produtividade, edifícios, ...). Além disso, esta calculadora pode ser baixada.</p><br/>

<h5>Diálogo de Configuração de Bens</h5>
<p>O botão no canto superior esquerdo da fábrica abre um menu mais detalhado. Lá, itens, edifícios, produtividade, módulos, efeitos e fornecimento de água podem ser aplicados ou inseridos. Ele lista apenas itens que alteram produtividade, bens de entrada ou força de trabalho e fornecem bens extras. Itens que não se enquadram em nenhuma das três categorias não são incluídos para maior clareza. Além disso, rotas comerciais e comerciantes são criados neste diálogo. O botão <b>Obter bens de</b> faz a fábrica produzir esse bem, ou importa o bem da ilha selecionada ou comerciante neutro (dependendo de qual você clicar).</p><br/>

<h5>Efeitos de Consumo, Cadeias de Produção e Itens de Bens Extras</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>Os botões estão à esquerda da barra de navegação.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>O diálogo de efeitos permite aplicar tecnologias pesquisadas (globalmente), Efeito de Patrono Exaltado (globalmente) e eventos (por sessão ou ilha).</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>O diálogo de seleção de patrono permite aplicar o patrono e inserir a devoção. Ele exibe o bônus e fábricas afetadas.</p><br/>

<h5>Gerenciamento de Ilhas e Rotas Comerciais</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >Ilha Selecionada</span> </div> <select name="islands" class="custom-select" ><option value="">Todas as Ilhas</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>Primeiro, é necessário abrir o <b>diálogo de gerenciamento de ilhas</b> clicando na engrenagem. Lá é possível criar novas ilhas. Depois de criar a primeira ilha, três novos elementos de controle aparecem no centro da barra de navegação: Trocar ilha, abrir gerenciamento de ilhas e abrir gerenciamento de rotas comerciais. Novas ilhas são associadas a uma <b>sessão</b>. A sessão influencia quais níveis de população, fábricas, itens e efeitos de consumo de bens aparecem. O botão <b>Deletar Tudo</b> reinicia a calculadora para seu estado inicial.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>Rotas comerciais são criadas</b> a partir do <b>diálogo de configuração de bens</b>. Existem dois tipos de rotas comerciais. O primeiro tipo são rotas para <b>comprar bens passivamente de comerciantes</b>. Clicando no botão <b>obter bens de</b> compra a demanda por esse bem de comerciantes. O segundo tipo são rotas para <b>transferir bens entre ilhas</b>. Como para bens extras, a demanda extra é aumentada de um lado e diminuída do outro. Ao abrir o diálogo de configuração de fábrica, a calculadora insere a <b>superprodução</b> no campo de entrada de quantidade para uma nova rota comercial. Quando a produção ou demanda da ilha mudam, botões aparecem ao lado de rotas comerciais adequadas que permitem adicionar a diferença. Um <span class="fa fa-exclamation-triangle " style="color:red"></span> em um campo de entrada sinaliza que a ilha de origem não produz o suficiente para suprir totalmente a rota comercial.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>O menu de rotas comerciais contém uma visão geral de todas as rotas comerciais, ordenadas pela ilha de origem. Clique no cabeçalho de uma coluna para ordenar de outra forma. É possível deletar rotas comerciais e ajustar sua carga lá.</p><br/>
<h6 class="font-weight-bold">Verificar as rotas do jogo</h6>
<p>Depois de importar um arquivo de troca com rotas do jogo e visitas registradas, o menu de rotas comerciais mostra mais duas colunas:</p>
<ul class="pl-4 mb-2">
<li><b>Consumo máx. entre visitas</b>: o que a ilha consome durante o maior dos últimos cinco intervalos entre visitas no destino (t/min × minutos).</li>
<li><b>Utilização</b>: esse consumo, somado em todas as rotas da calculadora que levam o bem à ilha, em relação ao que as rotas do jogo correspondentes conseguem descarregar por visita.</li>
</ul>
<p><b>Ponto vermelho</b> (geralmente acima de 100 %): os navios não conseguem entregar o suficiente por visita. No jogo, faça uma destas coisas:</p>
<ul class="pl-4 mb-2">
<li>dê mais porões ao bem, use navios com mais porões ou adicione navios ou uma segunda rota;</li>
<li>encurte o tempo entre visitas, por exemplo com menos paradas.</li>
</ul>
<p class="mb-2">Nenhum ponto vermelho aparece enquanto o registro do armazém mostrar que a ilha está sendo abastecida.</p>
<p><b>Ponto amarelo</b>: o abastecimento está em risco. A dica indica a causa:</p>
<ul class="pl-4 mb-2">
<li><b>Estoque mínimo baixo demais no destino</b>: aumente-o.</li>
<li><b>Pouco para carregar na origem</b>: produza mais lá, reduza o estoque mínimo dela ou alivie as rotas concorrentes.</li>
<li><b>O armazém de destino ficou vazio</b>: entregue mais por visita e verifique se a origem tem bens suficientes.</li>
</ul>
<p><b>Indisponível</b>: passe o mouse sobre o texto para ver o motivo, como poucas visitas registradas. Depois de alterar rotas no jogo, importe um novo arquivo quando mais visitas tiverem sido registradas.</p><br/>
<br/>

<h5>Aviso Legal</h5>
<p>A calculadora é fornecida sem garantia de qualquer tipo. O trabalho NÃO foi endossado pela Ubisoft Mainz de forma alguma. Todos os recursos do jogo Anno 117 são © da Ubisoft.</p><br/>
<p>Estes são especialmente, mas não exclusivamente, todos os ícones, designadores e valores de consumo.</p><br/>

<p>Este software está sob a licença MIT.</p><br/>

<h5>Autor</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>Bugs e melhorias</h5>
<span>Se você encontrar algum bug ou inconveniência ou se quiser sugerir melhorias, junte-se ao servidor Discord (veja o link acima) ou abra uma Issue no GitHub (</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`,

        russian: `<h5>Использование и Структура</h5>
<p>Введите текущее количество резиденций для каждого уровня в верхнюю строку. Производственные цепочки автоматически обновятся, когда вы покинете поле ввода. Отображаются только необходимые товары.</p>
<p>Буква в квадратных скобках перед именем жителя — это <b>горячая клавиша</b> для фокусировки на поле ввода. Там можно использовать клавиши со стрелками для увеличения или уменьшения числа.</p><br/>
<p>Строка ниже отображает <b>рабочую силу</b>, необходимую для работы всех зданий (округлённую до следующей полной фабрики).</p><br/>
<p>Затем следует <b>обзор необходимых товаров</b>. Нажатие на заголовок сворачивает каждый раздел.</p><br/>
<p>Каждая карточка отображает название товара, его значок, количество построенных/необходимых зданий и скорость производства в тоннах в минуту. Количество зданий имеет, если активировано, два знака после запятой для прямого отображения объёма избыточных мощностей. Нижняя часть плитки отображает <b>производство фабрики</b> (которое генерируется на складе готовой продукции фабрики плюс избыточные товары).</p>
<p>Поскольку <b>строительные материалы</b> делят промежуточные товары с расходными материалами, они явно перечислены (в отличие от калькуляторов для предыдущих Anno), чтобы лучше планировать производство шахт. Количество фабрик должно быть введено вручную.</p><br/>

<h5>Настройка Населения</h5>
<p>Кнопка в верхнем левом углу уровней населения открывает специальное меню. Жители автоматически рассчитываются на основе количества резиденций, эффектов потребления и удовлетворённых потребностей.</p>
<p>Потребности, сгруппированные по категориям, находятся под жителями. Флажок рядом с товаром (раз)блокирует потребность. Нажатие на флажок рядом с заголовком (сни)мает галочку со всей категории. Значок рынка открывает обзор производственной цепочки.</p><br/>

<h5>Глобальные Настройки</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>Кнопки справа на панели навигации служат для управления калькулятором. Они переключают тёмный режим, открывают настройки, показывают справку или открывают диалог загрузки. Язык и количество отображаемой информации можно настроить в параметрах. В <b>области загрузки</b> можно импортировать и экспортировать <b>конфигурацию</b> (настройки, острова, производительность, здания, ...). Кроме того, этот калькулятор можно загрузить.</p><br/>

<h5>Диалог Конфигурации Товаров</h5>
<p>Кнопка в верхнем левом углу фабрики открывает более подробное меню. Там можно применить или ввести предметы, здания, производительность, модули, эффекты и водоснабжение. Он перечисляет только предметы, которые изменяют производительность, входящие товары или рабочую силу и предоставляют дополнительные товары. Предметы, которые не относятся ни к одной из трёх категорий, не включены для ясности. Кроме того, в этом диалоге создаются торговые маршруты и торговцы. Кнопка <b>Получить товары от</b> заставляет фабрику производить этот товар или импортирует товар с выбранного острова или от нейтрального торговца (в зависимости от того, на какой вы нажмёте).</p><br/>

<h5>Эффекты Потребления, Производственные Цепочки и Предметы Дополнительных Товаров</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>Кнопки находятся слева на панели навигации.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>Диалог эффектов позволяет применить исследованные технологии (глобально), Эффект Главного Покровителя (глобально) и события (по сессиям или островам).</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>Диалог выбора покровителя позволяет применить покровителя и ввести почитание. Он отображает бонус и затронутые фабрики.</p><br/>

<h5>Управление Островами и Торговыми Маршрутами</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >Выбранный Остров</span> </div> <select name="islands" class="custom-select" ><option value="">Все Острова</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>Сначала нужно открыть <b>диалог управления островами</b>, нажав на шестерёнку. Там можно создавать новые острова. После создания первого острова три новых элемента управления появляются в центре панели навигации: Переключить остров, открыть управление островами и открыть управление торговыми маршрутами. Новые острова связаны с <b>сессией</b>. Сессия влияет на то, какие уровни населения, фабрики, предметы и эффекты потребления товаров отображаются. Кнопка <b>Удалить Всё</b> сбрасывает калькулятор в исходное состояние.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>Торговые маршруты создаются</b> из <b>диалога конфигурации товаров</b>. Существует два вида торговых маршрутов. Первый вид — это маршруты для <b>пассивной покупки товаров у торговцев</b>. Нажатие кнопки <b>получить товары от</b> покупает спрос на этот товар у торговцев. Второй вид — это маршруты для <b>передачи товаров между островами</b>. Как и для дополнительных товаров, дополнительный спрос увеличивается с одной стороны и уменьшается с другой. При открытии диалога конфигурации фабрики калькулятор вводит <b>перепроизводство</b> в поле ввода количества для нового торгового маршрута. Когда производство или спрос острова изменяются, рядом с подходящими торговыми маршрутами появляются кнопки, позволяющие добавить разницу. <span class="fa fa-exclamation-triangle " style="color:red"></span> в поле ввода сигнализирует, что исходный остров производит недостаточно, чтобы полностью обеспечить торговый маршрут.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>Меню торговых маршрутов содержит обзор всех торговых маршрутов, отсортированных по острову-источнику. Щёлкните по заголовку столбца, чтобы изменить сортировку. Там можно удалять торговые маршруты и корректировать их нагрузку.</p><br/>
<h6 class="font-weight-bold">Проверка игровых маршрутов</h6>
<p>После импорта файла обмена с игровыми маршрутами и записанными заходами в меню торговых маршрутов появляются ещё два столбца:</p>
<ul class="pl-4 mb-2">
<li><b>Макс. потребление между заходами</b>: сколько остров потребляет за самый долгий из пяти последних интервалов между заходами в пункт назначения (т/мин × минуты).</li>
<li><b>Загрузка</b>: это потребление, суммированное по всем маршрутам калькулятора, доставляющим товар на остров, по отношению к тому, что подходящие игровые маршруты могут выгрузить за один заход.</li>
</ul>
<p><b>Красная точка</b> (обычно выше 100 %): корабли не успевают доставить достаточно за один заход. В игре сделайте одно из следующего:</p>
<ul class="pl-4 mb-2">
<li>выделите товару больше трюмов, используйте корабли с большим числом трюмов или добавьте корабли либо второй маршрут;</li>
<li>сократите время между заходами, например уменьшив число остановок.</li>
</ul>
<p class="mb-2">Красная точка не появляется, пока записи о складе показывают, что остров снабжается.</p>
<p><b>Жёлтая точка</b>: снабжение под угрозой. Подсказка называет причину:</p>
<ul class="pl-4 mb-2">
<li><b>Слишком низкий минимальный запас в пункте назначения</b>: увеличьте его.</li>
<li><b>Слишком мало товара для погрузки в источнике</b>: производите там больше, снизьте минимальный запас или разгрузите конкурирующие маршруты.</li>
<li><b>Склад в пункте назначения пустел</b>: доставляйте больше за заход и проверьте, хватает ли товара в источнике.</li>
</ul>
<p><b>Недоступно</b>: наведите курсор, чтобы увидеть причину, например слишком мало записанных заходов. После изменения маршрутов в игре импортируйте новый файл, когда будут записаны новые заходы.</p><br/>
<br/>

<h5>Отказ от ответственности</h5>
<p>Калькулятор предоставляется без каких-либо гарантий. Работа НЕ была одобрена Ubisoft Mainz каким-либо образом. Все ресурсы из игры Anno 117 © Ubisoft.</p><br/>
<p>Это особенно, но не исключительно, все значки, обозначения и значения потребления.</p><br/>

<p>Это программное обеспечение распространяется под лицензией MIT.</p><br/>

<h5>Автор</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>Ошибки и улучшения</h5>
<span>Если вы столкнулись с какими-либо ошибками или неудобствами или если вы хотите предложить улучшения, присоединяйтесь к серверу Discord (см. ссылку выше) или откройте Issue на GitHub (</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`,

        polish: `<h5>Użytkowanie i Struktura</h5>
<p>Wprowadź obecną liczbę rezydencji dla każdego poziomu w górnym wierszu. Łańcuchy produkcyjne zostaną automatycznie zaktualizowane po opuszczeniu pola wprowadzania. Wyświetlane są tylko wymagane towary.</p>
<p>Litera w nawiasach kwadratowych przed nazwą mieszkańca to <b>klawisz skrótu</b> do ustawienia fokusa w polu wprowadzania. Tam można używać klawiszy strzałek do zwiększania lub zmniejszania liczby.</p><br/>
<p>Wiersz poniżej wyświetla <b>siłę roboczą</b> wymaganą do obsługi wszystkich budynków (zaokrągloną w górę do następnej kompletnej fabryki).</p><br/>
<p>Następnie znajduje się <b>przegląd wymaganych towarów</b>. Kliknięcie nagłówka zwija każdą sekcję.</p><br/>
<p>Każda karta wyświetla nazwę towaru, jego ikonę, liczbę zbudowanych/wymaganych budynków oraz tempo produkcji w tonach na minutę. Liczba budynków ma, jeśli jest aktywowana, dwa miejsca dziesiętne, aby bezpośrednio pokazać ilość nadwyżek mocy produkcyjnych. Dół kafelka wyświetla <b>produkcję fabryki</b> (która jest generowana w magazynie wyjściowym fabryki plus nadwyżka towarów).</p>
<p>Ponieważ <b>materiały budowlane</b> dzielą towary pośrednie z materiałami eksploatacyjnymi, są one wyraźnie wymienione (w przeciwieństwie do kalkulatorów dla poprzednich Anno), aby lepiej zaplanować produkcję kopalni. Liczba fabryk musi być wprowadzona ręcznie.</p><br/>

<h5>Konfiguracja Populacji</h5>
<p>Przycisk w lewym górnym rogu poziomów populacji otwiera dedykowane menu. Mieszkańcy są automatycznie obliczani na podstawie liczby rezydencji, efektów konsumpcji i dostarczonych potrzeb.</p>
<p>Potrzeby pogrupowane według kategorii znajdują się poniżej mieszkańców. Pole wyboru obok towaru (od)blokuje potrzebę. Kliknięcie pola wyboru obok nagłówka (od)zaznacza całą kategorię. Ikona rynku otwiera przegląd łańcucha produkcyjnego.</p><br/>

<h5>Ustawienia Globalne</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>Przyciski po prawej stronie paska nawigacji służą do zarządzania kalkulatorem. Przełączają tryb ciemny, otwierają ustawienia, pokazują pomoc lub otwierają okno pobierania. Język i ilość wyświetlanych informacji można dostosować w ustawieniach. W <b>obszarze pobierania</b> można importować i eksportować <b>konfigurację</b> (ustawienia, wyspy, produktywność, budynki, ...). Ponadto kalkulator można pobrać.</p><br/>

<h5>Okno Konfiguracji Towarów</h5>
<p>Przycisk w lewym górnym rogu fabryki otwiera bardziej szczegółowe menu. Tam można zastosować lub wprowadzić przedmioty, budynki, produktywność, moduły, efekty i zaopatrzenie w wodę. Wymienia tylko przedmioty, które zmieniają produktywność, towary wejściowe lub siłę roboczą i zapewniają dodatkowe towary. Przedmioty, które nie należą do żadnej z trzech kategorii, nie są uwzględnione dla przejrzystości. Oprócz tego w tym oknie tworzone są trasy handlowe i kupcy. Przycisk <b>Uzyskaj towary od</b> sprawia, że fabryka produkuje ten towar lub importuje towar z wybranej wyspy lub neutralnego kupca (w zależności od tego, który klikniesz).</p><br/>

<h5>Efekty Konsumpcji, Łańcuchy Produkcyjne i Przedmioty Dodatkowych Towarów</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>Przyciski znajdują się po lewej stronie paska nawigacji.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>Okno efektów pozwala zastosować zbadane technologie (globalnie), Efekt Podniosłego Patrona (globalnie) oraz wydarzenia (na sesję lub wyspę).</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>Okno wyboru patrona pozwala zastosować patrona i wprowadzić oddanie. Wyświetla bonus i dotknięte fabryki.</p><br/>

<h5>Zarządzanie Wyspami i Trasami Handlowymi</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >Wybrana Wyspa</span> </div> <select name="islands" class="custom-select" ><option value="">Wszystkie Wyspy</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>Najpierw należy otworzyć <b>okno zarządzania wyspami</b>, klikając koło zębate. Tam można tworzyć nowe wyspy. Po utworzeniu pierwszej wyspy, trzy nowe elementy sterujące pojawiają się na środku paska nawigacji: Przełącz wyspę, otwórz zarządzanie wyspami i otwórz zarządzanie trasami handlowymi. Nowe wyspy są powiązane z <b>sesją</b>. Sesja wpływa na to, które poziomy populacji, fabryki, przedmioty i efekty konsumpcji towarów się pojawiają. Przycisk <b>Usuń Wszystko</b> resetuje kalkulator do stanu początkowego.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>Trasy handlowe są tworzone</b> z <b>okna konfiguracji towarów</b>. Istnieją dwa rodzaje tras handlowych. Pierwszy rodzaj to trasy do <b>pasywnego zakupu towarów od kupców</b>. Kliknięcie przycisku <b>uzyskaj towary od</b> kupuje popyt na ten towar od kupców. Drugi rodzaj to trasy do <b>transferu towarów między wyspami</b>. Podobnie jak w przypadku dodatkowych towarów, dodatkowy popyt jest zwiększany po jednej stronie i zmniejszany po drugiej. Podczas otwierania okna konfiguracji fabryki, kalkulator wprowadza <b>nadprodukcję</b> do pola wprowadzania ilości dla nowej trasy handlowej. Gdy produkcja lub popyt wyspy się zmienią, przyciski pojawiają się obok odpowiednich tras handlowych, które pozwalają dodać różnicę. <span class="fa fa-exclamation-triangle " style="color:red"></span> przy polu wprowadzania sygnalizuje, że wyspa źródłowa nie produkuje wystarczająco dużo, aby w pełni zaopatrzyć trasę handlową.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>Menu tras handlowych zawiera przegląd wszystkich tras handlowych, posortowanych według wyspy źródłowej. Kliknięcie nagłówka kolumny zmienia sortowanie. Tam można usuwać trasy handlowe i dostosowywać ich ładunek.</p><br/>
<h6 class="font-weight-bold">Sprawdzanie tras z gry</h6>
<p>Po zaimportowaniu pliku wymiany z trasami z gry i zarejestrowanymi wizytami menu tras handlowych pokazuje dwie dodatkowe kolumny:</p>
<ul class="pl-4 mb-2">
<li><b>Maks. konsumpcja między wizytami</b>: ile wyspa zużywa w najdłuższym z pięciu ostatnich odstępów między wizytami w miejscu docelowym (t/min × minuty).</li>
<li><b>Wykorzystanie</b>: to zużycie, zsumowane po wszystkich trasach kalkulatora dostarczających towar na wyspę, w stosunku do tego, co pasujące trasy z gry mogą rozładować podczas jednej wizyty.</li>
</ul>
<p><b>Czerwona kropka</b> (zwykle powyżej 100 %): statki nie są w stanie dostarczyć dość podczas jednej wizyty. W grze można:</p>
<ul class="pl-4 mb-2">
<li>przydzielić towarowi więcej ładowni, użyć statków z większą liczbą ładowni albo dodać statki lub drugą trasę;</li>
<li>skrócić czas między wizytami, na przykład przez mniejszą liczbę przystanków.</li>
</ul>
<p class="mb-2">Czerwona kropka nie pojawia się, dopóki zapis stanu magazynu pokazuje, że wyspa jest zaopatrywana.</p>
<p><b>Żółta kropka</b>: zaopatrzenie jest zagrożone. Podpowiedź wskazuje przyczynę:</p>
<ul class="pl-4 mb-2">
<li><b>Zbyt niski minimalny zapas w miejscu docelowym</b>: zwiększ go.</li>
<li><b>Za mało towaru do załadunku u źródła</b>: produkuj tam więcej, obniż minimalny zapas lub odciąż konkurujące trasy.</li>
<li><b>Magazyn docelowy był pusty</b>: dostarczaj więcej na wizytę i sprawdź, czy źródło ma dość towaru.</li>
</ul>
<p><b>Niedostępne</b>: najedź kursorem, aby zobaczyć powód, na przykład zbyt mało zarejestrowanych wizyt. Po zmianie tras w grze zaimportuj nowy plik, gdy zostaną zarejestrowane kolejne wizyty.</p><br/>
<br/>

<h5>Zastrzeżenie</h5>
<p>Kalkulator jest dostarczany bez żadnej gwarancji. Praca NIE została zatwierdzona przez Ubisoft Mainz w żaden sposób. Wszystkie zasoby z gry Anno 117 są © przez Ubisoft.</p><br/>
<p>Są to szczególnie, ale nie wyłącznie, wszystkie ikony, oznaczenia i wartości konsumpcji.</p><br/>

<p>To oprogramowanie jest objęte licencją MIT.</p><br/>

<h5>Autor</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>Błędy i ulepszenia</h5>
<span>Jeśli napotkasz jakiekolwiek błędy lub niedogodności lub jeśli chcesz zasugerować ulepszenia, dołącz do serwera Discord (zobacz link powyżej) lub otwórz Issue na GitHubie (</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`,

        korean: `<h5>사용법 및 구조</h5>
<p>최상단 행에 레벨별 거주지의 현재 수를 입력하세요. 입력 필드를 벗어나면 생산 체인이 자동으로 업데이트됩니다. 필요한 물품만 표시됩니다.</p>
<p>주민 이름 앞의 대괄호 안에 있는 문자는 입력 필드에 포커스를 맞추기 위한 <b>단축키</b>입니다. 화살표 키를 사용하여 숫자를 증가 또는 감소시킬 수 있습니다.</p><br/>
<p>아래 행에는 모든 건물을 운영하는 데 필요한 <b>노동력</b>이 표시됩니다(다음 완전한 공장으로 올림).</p><br/>
<p>그 다음에는 <b>필요한 물품 개요</b>가 표시됩니다. 제목을 클릭하면 각 섹션이 접힙니다.</p><br/>
<p>각 카드에는 물품 이름, 아이콘, 건설된/필요한 건물 수, 분당 톤 단위의 생산율이 표시됩니다. 건물 수는 활성화된 경우 소수점 두 자리로 표시되어 초과 생산 능력을 직접 보여줍니다. 타일 하단에는 공장의 <b>생산량</b>(공장 출력 저장소에서 생성된 것과 초과 물품)이 표시됩니다.</p>
<p><b>건설 자재</b>는 소비재와 중간 물품을 공유하므로 광산 생산을 더 잘 계획하기 위해 명시적으로 나열됩니다(이전 Anno 계산기와 달리). 공장 수는 수동으로 입력해야 합니다.</p><br/>

<h5>인구 구성</h5>
<p>인구 레벨 왼쪽 상단의 버튼은 전용 메뉴를 엽니다. 주민은 거주지 수, 소비 효과 및 제공된 요구 사항에 따라 자동으로 계산됩니다.</p>
<p>카테고리별로 그룹화된 요구 사항은 주민 아래에 있습니다. 물품 옆의 확인란은 요구 사항을 잠금 해제하거나 잠급니다. 제목 옆의 확인란을 클릭하면 전체 카테고리가 선택 또는 선택 취소됩니다. 시장 아이콘은 생산 체인 개요를 엽니다.</p><br/>

<h5>전역 설정</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>탐색 모음 오른쪽의 버튼은 계산기 관리에 사용됩니다. 다크 모드 전환, 설정 열기, 도움말 표시 또는 다운로드 대화 상자를 엽니다. 설정에서 언어와 표시되는 정보의 양을 조정할 수 있습니다. <b>다운로드 영역</b>에서 <b>구성</b>(설정, 섬, 생산성, 건물 등)을 가져오고 내보낼 수 있습니다. 또한 이 계산기를 다운로드할 수 있습니다.</p><br/>

<h5>물품 구성 대화 상자</h5>
<p>공장 왼쪽 상단의 버튼은 더 자세한 메뉴를 엽니다. 여기에서 아이템, 건물, 생산성, 모듈, 효과 및 물 공급을 적용하거나 입력할 수 있습니다. 생산성, 입력 물품 또는 노동력을 변경하고 추가 물품을 제공하는 아이템만 나열됩니다. 세 가지 카테고리에 해당하지 않는 아이템은 명확성을 위해 포함되지 않습니다. 또한 이 대화 상자에서 무역로와 상인이 생성됩니다. <b>물품 공급처</b> 버튼은 공장이 해당 물품을 생산하도록 하거나 선택한 섬 또는 중립 상인에서 물품을 수입합니다(클릭한 항목에 따라 다름).</p><br/>

<h5>소비 효과, 생산 체인 및 추가 물품 아이템</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>버튼은 탐색 모음 왼쪽에 있습니다.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>효과 대화 상자에서 연구된 기술(전역), 고귀한 수호신 효과(전역) 및 이벤트(세션 또는 섬별)를 적용할 수 있습니다.</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>수호신 선택 대화 상자에서 수호신을 적용하고 헌신도를 입력할 수 있습니다. 보너스와 영향을 받는 공장이 표시됩니다.</p><br/>

<h5>섬 및 무역로 관리</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >선택된 섬</span> </div> <select name="islands" class="custom-select" ><option value="">모든 섬</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>먼저 톱니바퀴를 클릭하여 <b>섬 관리 대화 상자</b>를 열어야 합니다. 거기에서 새 섬을 만들 수 있습니다. 첫 번째 섬을 만든 후 탐색 모음 중앙에 세 개의 새로운 제어 요소가 나타납니다: 섬 전환, 섬 관리 열기, 무역로 관리 열기. 새 섬은 <b>세션</b>과 연결됩니다. 세션은 어떤 인구 레벨, 공장, 아이템 및 물품 소비 효과가 표시되는지에 영향을 줍니다. <b>모두 삭제</b> 버튼은 계산기를 초기 상태로 재설정합니다.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>무역로는</b> <b>물품 구성 대화 상자</b>에서 <b>생성됩니다</b>. 무역로에는 두 가지 유형이 있습니다. 첫 번째 유형은 <b>상인으로부터 물품을 수동적으로 구매하는</b> 경로입니다. <b>물품 공급처</b> 버튼을 클릭하면 상인으로부터 이 물품에 대한 수요를 구매합니다. 두 번째 유형은 <b>섬 간에 물품을 전송하는</b> 경로입니다. 추가 물품과 마찬가지로 추가 수요는 한쪽에서 증가하고 다른 쪽에서 감소합니다. 공장 구성 대화 상자를 열면 계산기는 새 무역로의 수량 입력 필드에 <b>초과 생산</b>을 입력합니다. 생산 또는 섬 수요가 변경되면 적절한 무역로 옆에 버튼이 나타나 차이를 추가할 수 있습니다. 입력 필드의 <span class="fa fa-exclamation-triangle " style="color:red"></span>는 원천 섬이 무역로를 완전히 공급하기에 충분하게 생산하지 못함을 나타냅니다.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>무역로 메뉴에는 모든 무역로의 개요가 출발 섬 순서로 표시됩니다. 열 제목을 클릭하면 정렬을 바꿀 수 있습니다. 거기에서 무역로를 삭제하고 화물을 조정할 수 있습니다.</p><br/>
<h6 class="font-weight-bold">게임 항로 확인</h6>
<p>게임 항로와 방문 기록이 담긴 교환 파일을 가져오면 무역로 메뉴에 열이 두 개 더 표시됩니다.</p>
<ul class="pl-4 mb-2">
<li><b>방문 간 최대 소비량</b>: 목적지의 최근 다섯 번의 방문 간격 중 가장 긴 시간 동안 섬이 소비하는 양입니다(t/분 × 분).</li>
<li><b>이용률</b>: 해당 상품을 섬으로 나르는 모든 계산기 항로의 소비량을 합산해, 일치하는 게임 항로가 방문당 내릴 수 있는 양과 비교한 비율입니다.</li>
</ul>
<p><b>빨간 점</b> (보통 100% 초과): 선박이 방문당 충분한 양을 나르지 못합니다. 게임에서 다음 중 하나를 하세요.</p>
<ul class="pl-4 mb-2">
<li>상품에 화물 칸을 더 배정하거나, 화물 칸이 많은 선박을 쓰거나, 선박 또는 두 번째 항로를 추가합니다.</li>
<li>정박지를 줄이는 등 방문 간격을 줄입니다.</li>
</ul>
<p class="mb-2">창고 기록상 섬에 공급이 이루어지고 있으면 빨간 점이 표시되지 않습니다.</p>
<p><b>노란 점</b>: 공급이 위험합니다. 툴팁에 원인이 표시됩니다.</p>
<ul class="pl-4 mb-2">
<li><b>목적지의 최소 재고가 너무 낮음</b>: 최소 재고를 올리세요.</li>
<li><b>출발지에서 실을 양이 너무 적음</b>: 그곳의 생산을 늘리거나, 최소 재고를 낮추거나, 경쟁 항로의 부담을 줄이세요.</li>
<li><b>목적지 창고가 비었음</b>: 방문당 더 많이 운송하고 출발지에 상품이 충분한지 확인하세요.</li>
</ul>
<p><b>사용 불가</b>: 마우스를 올리면 방문 기록 부족과 같은 이유가 표시됩니다. 게임에서 항로를 바꾼 뒤에는 방문이 더 기록되면 새 파일을 가져오세요.</p><br/>
<br/>

<h5>면책 조항</h5>
<p>계산기는 어떠한 종류의 보증도 없이 제공됩니다. 이 작업은 어떤 방식으로도 Ubisoft Mainz의 승인을 받지 않았습니다. Anno 117 게임의 모든 자산은 © Ubisoft입니다.</p><br/>
<p>여기에는 특히 모든 아이콘, 지정자 및 소비 값이 포함되지만 이에 국한되지 않습니다.</p><br/>

<p>이 소프트웨어는 MIT 라이선스를 따릅니다.</p><br/>

<h5>저자</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>버그 및 개선 사항</h5>
<span>버그나 불편함을 발견하거나 개선 사항을 제안하고 싶다면 Discord 서버에 가입하거나(위 링크 참조) GitHub에서 Issue를 여십시오(</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`,

        japanese: `<h5>使用方法と構造</h5>
<p>最上段に各レベルの住居の現在の数を入力してください。入力フィールドから離れると、生産チェーンが自動的に更新されます。必要な品物のみが表示されます。</p>
<p>住民名の前の角括弧内の文字は、入力フィールドにフォーカスするための<b>ホットキー</b>です。そこで矢印キーを使用して数値を増減できます。</p><br/>
<p>下の行には、すべての建物を稼働させるために必要な<b>労働力</b>が表示されます（次の完全な工場に切り上げられます）。</p><br/>
<p>その後、<b>必要な品物の概要</b>が続きます。見出しをクリックすると、各セクションを折りたたむことができます。</p><br/>
<p>各カードには、品物の名前、そのアイコン、建設済み/必要な建物の数、および毎分トン単位の生産率が表示されます。建物の数は、有効にすると小数点以下2桁で表示され、過剰能力の量を直接示します。タイルの下部には、工場の<b>生産量</b>（工場の出力倉庫で生成されたものと余剰品物）が表示されます。</p>
<p><b>建設資材</b>は消耗品と中間品物を共有するため、鉱山の生産をより適切に計画するために明示的にリストされています（以前のAnnoの計算機とは異なります）。工場の数は手動で入力する必要があります。</p><br/>

<h5>人口設定</h5>
<p>人口レベルの左上のボタンは、専用メニューを開きます。住民は、住居の数、消費効果、および供給された需要に基づいて自動的に計算されます。</p>
<p>カテゴリごとにグループ化された需要は、住民の下にあります。品物の横のチェックボックスで需要の（ロック解除）ロックが行われます。見出しの横のチェックボックスをクリックすると、カテゴリ全体が（チェック解除）チェックされます。市場アイコンは生産チェーンの概要を開きます。</p><br/>

<h5>グローバル設定</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>ナビゲーションバーの右側のボタンは、計算機の管理に使用されます。ダークモードの切り替え、設定を開く、ヘルプの表示、またはダウンロードダイアログを開きます。設定で言語と表示される情報の量を調整できます。<b>ダウンロードエリア</b>では、<b>設定</b>（設定、島、生産性、建物など）をインポートおよびエクスポートできます。さらに、この計算機をダウンロードできます。</p><br/>

<h5>品物設定ダイアログ</h5>
<p>工場の左上のボタンは、より詳細なメニューを開きます。そこで、アイテム、建物、生産性、モジュール、効果、および給水を適用または入力できます。生産性、入力品物、または労働力を変更し、追加品物を提供するアイテムのみがリストされます。3つのカテゴリのいずれにも該当しないアイテムは、明確性のために含まれていません。さらに、このダイアログで貿易ルートと商人が作成されます。<b>品物の入手元</b>ボタンは、工場にその品物を生産させるか、選択した島または中立商人から品物をインポートします（クリックした方によって異なります）。</p><br/>

<h5>消費効果、生産チェーン、追加品物アイテム</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>ボタンはナビゲーションバーの左側にあります。</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>効果ダイアログでは、研究された技術（グローバル）、高位祭神の効果（グローバル）、およびイベント（セッションまたは島ごと）を適用できます。</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>祭神選択ダイアログでは、祭神を適用し、信心を入力できます。ボーナスと影響を受ける工場が表示されます。</p><br/>

<h5>島と貿易ルートの管理</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >選択された島</span> </div> <select name="islands" class="custom-select" ><option value="">すべての島</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>まず、歯車をクリックして<b>島管理ダイアログ</b>を開く必要があります。そこで新しい島を作成できます。最初の島を作成すると、ナビゲーションバーの中央に3つの新しいコントロール要素が表示されます：島の切り替え、島管理を開く、貿易ルート管理を開く。新しい島は<b>セッション</b>に関連付けられます。セッションは、どの人口レベル、工場、アイテム、および品物消費効果が表示されるかに影響します。<b>すべて削除</b>ボタンは、計算機を初期状態にリセットします。</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>貿易ルートは</b><b>品物設定ダイアログ</b>から<b>作成されます</b>。貿易ルートには2種類あります。最初のタイプは、<b>商人から品物を受動的に購入する</b>ルートです。<b>品物の入手元</b>ボタンをクリックすると、商人からこの品物の需要が購入されます。2番目のタイプは、<b>島間で品物を転送する</b>ルートです。追加品物と同様に、追加需要は一方で増加し、他方で減少します。工場設定ダイアログを開くと、計算機は新しい貿易ルートの数量入力フィールドに<b>過剰生産</b>を入力します。生産または島の需要が変化すると、適切な貿易ルートの横にボタンが表示され、差分を追加できます。入力フィールドの<span class="fa fa-exclamation-triangle " style="color:red"></span>は、供給元の島が貿易ルートを完全に供給するのに十分な生産をしていないことを示します。</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>貿易ルートメニューには、すべての貿易ルートの概要が出発元の島の順に表示されます。列の見出しをクリックすると並べ替えを変更できます。そこで貿易ルートを削除し、その負荷を調整できます。</p><br/>
<h6 class="font-weight-bold">ゲーム内ルートの確認</h6>
<p>ゲーム内ルートと訪問記録を含む交換ファイルをインポートすると、貿易ルートメニューに2つの列が追加されます。</p>
<ul class="pl-4 mb-2">
<li><b>訪問間の最大消費</b>：目的地での直近5回の訪問間隔のうち最も長い間に、島が消費する量です（t/分 × 分）。</li>
<li><b>利用率</b>：その商品を島に運ぶすべての計算機ルートの消費量を合計し、対応するゲーム内ルートが1回の訪問で荷下ろしできる量と比べた割合です。</li>
</ul>
<p><b>赤い点</b>（通常は100%超）：1回の訪問で船が十分な量を運べません。ゲーム内で次のいずれかを行ってください。</p>
<ul class="pl-4 mb-2">
<li>その商品に割り当てる貨物スロットを増やす、スロットの多い船を使う、または船や2つ目のルートを追加する。</li>
<li>停泊地を減らすなどして、訪問間隔を短くする。</li>
</ul>
<p class="mb-2">倉庫の記録から島に供給できていることが分かる間は、赤い点は表示されません。</p>
<p><b>黄色い点</b>：供給に危険があります。ツールチップに原因が表示されます。</p>
<ul class="pl-4 mb-2">
<li><b>目的地の最低在庫が低すぎる</b>：引き上げてください。</li>
<li><b>積み込み元で積める量が少なすぎる</b>：そこでの生産を増やすか、最低在庫を下げるか、競合するルートの負担を減らしてください。</li>
<li><b>目的地の倉庫が空になった</b>：1回の訪問で運ぶ量を増やし、積み込み元に十分な商品があるか確認してください。</li>
</ul>
<p><b>利用不可</b>：カーソルを合わせると、訪問記録が少なすぎるなどの理由が表示されます。ゲーム内でルートを変更したら、訪問がさらに記録されてから新しいファイルをインポートしてください。</p><br/>
<br/>

<h5>免責事項</h5>
<p>計算機は、いかなる種類の保証もなく提供されます。この作品は、いかなる形でもUbisoft Mainzによって承認されていません。Anno 117ゲームのすべてのアセットは、©Ubisoftです。</p><br/>
<p>これらは特に、すべてのアイコン、指定子、および消費値を含みますが、これらに限定されません。</p><br/>

<p>このソフトウェアはMITライセンスの下にあります。</p><br/>

<h5>著者</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>バグと改善</h5>
<span>バグや不便な点に遭遇した場合、または改善を提案したい場合は、Discordサーバーに参加する（上記のリンクを参照）か、GitHubでIssueを開いてください（</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>）</span>`,

        italian: `<h5>Uso e Struttura</h5>
<p>Inserisci il numero attuale di residenze per livello nella riga superiore. Le catene di produzione si aggiorneranno automaticamente quando si lascia il campo di input. Vengono visualizzati solo i beni richiesti.</p>
<p>La lettera tra parentesi quadre prima del nome del residente è il <b>tasto di scelta rapida</b> per mettere a fuoco il campo di input. Lì, puoi usare i tasti freccia per aumentare o diminuire il numero.</p><br/>
<p>La riga sottostante mostra la <b>forza lavoro</b> necessaria per gestire tutti gli edifici (arrotondata alla fabbrica completa successiva).</p><br/>
<p>Successivamente segue una <b>panoramica dei beni richiesti</b>. Cliccando sul titolo, ogni sezione può essere compressa.</p><br/>
<p>Ogni scheda mostra il nome del bene, la sua icona, il numero di edifici costruiti/richiesti e il tasso di produzione in tonnellate al minuto. Il numero di edifici ha, se attivato, due cifre decimali per mostrare direttamente la quantità di capacità in eccesso. La parte inferiore della scheda mostra la <b>produzione della fabbrica</b> (che viene generata nello stoccaggio di uscita della fabbrica più i beni in eccesso).</p>
<p>Poiché i <b>materiali da costruzione</b> condividono beni intermedi con i consumabili, sono elencati esplicitamente (a differenza dei calcolatori per i precedenti Anno) per pianificare meglio la produzione delle miniere. Il numero di fabbriche deve essere inserito manualmente.</p><br/>

<h5>Configurazione della Popolazione</h5>
<p>Il pulsante in alto a sinistra dei livelli di popolazione apre un menu dedicato. I residenti vengono calcolati automaticamente in base al numero di residenze, agli effetti di consumo e ai bisogni forniti.</p>
<p>I bisogni raggruppati per categoria si trovano sotto i residenti. La casella di controllo accanto al bene (s)blocca il bisogno. Cliccando sulla casella di controllo accanto al titolo si (de)seleziona l'intera categoria. L'icona del mercato apre la panoramica della catena di produzione.</p><br/>

<h5>Impostazioni Globali</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>I pulsanti a destra della barra di navigazione servono per gestire il calcolatore. Attivano la modalità scura, aprono le impostazioni, mostrano l'aiuto o aprono la finestra di download. La lingua e la quantità di informazioni visualizzate possono essere regolate nelle impostazioni. Nell'<b>area di download</b> è possibile importare ed esportare la <b>configurazione</b> (impostazioni, isole, produttività, edifici, ...). Inoltre, questo calcolatore può essere scaricato.</p><br/>

<h5>Finestra di Configurazione Beni</h5>
<p>Il pulsante in alto a sinistra della fabbrica apre un menu più dettagliato. Lì, oggetti, edifici, produttività, moduli, effetti e approvvigionamento idrico possono essere applicati o inseriti. Elenca solo gli oggetti che modificano la produttività, i beni in ingresso o la forza lavoro e forniscono beni extra. Gli oggetti che non rientrano in nessuna delle tre categorie non sono inclusi per chiarezza. Inoltre, le rotte commerciali e i mercanti vengono creati in questa finestra. Il pulsante <b>Ottieni beni da</b> fa produrre quel bene alla fabbrica, o importa il bene dall'isola selezionata o dal mercante neutrale (a seconda di quale si clicca).</p><br/>

<h5>Effetti di Consumo, Catene di Produzione e Oggetti Beni Extra</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>I pulsanti si trovano a sinistra della barra di navigazione.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>La finestra degli effetti consente di applicare tecnologie ricercate (globalmente), Effetto Divinità Eccelsa (globalmente) ed eventi (per sessione o isola).</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>La finestra di selezione della divinità protettrice consente di applicare la divinità protettrice e inserire la devozione. Mostra il bonus e le fabbriche interessate.</p><br/>

<h5>Gestione Isole e Rotte Commerciali</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >Isola Selezionata</span> </div> <select name="islands" class="custom-select" ><option value="">Tutte le Isole</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>Per prima cosa, è necessario aprire la <b>finestra di gestione isole</b> cliccando sull'ingranaggio. Lì è possibile creare nuove isole. Dopo aver creato la prima isola, tre nuovi elementi di controllo appaiono al centro della barra di navigazione: Cambia isola, apri gestione isole e apri gestione rotte commerciali. Le nuove isole sono associate a una <b>sessione</b>. La sessione influenza quali livelli di popolazione, fabbriche, oggetti ed effetti di consumo beni appaiono. Il pulsante <b>Elimina Tutto</b> ripristina il calcolatore al suo stato iniziale.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>Le rotte commerciali vengono create</b> dalla <b>finestra di configurazione beni</b>. Esistono due tipi di rotte commerciali. Il primo tipo sono le rotte per <b>acquistare beni passivamente dai mercanti</b>. Cliccando il pulsante <b>ottieni beni da</b> si acquista la domanda per questo bene dai mercanti. Il secondo tipo sono le rotte per <b>trasferire beni tra isole</b>. Come per i beni extra, la domanda extra è aumentata da un lato e diminuita dall'altro. Quando si apre la finestra di configurazione della fabbrica, il calcolatore inserisce la <b>sovrapproduzione</b> nel campo di input della quantità per una nuova rotta commerciale. Quando la produzione o la domanda dell'isola cambiano, compaiono pulsanti accanto alle rotte commerciali appropriate che permettono di aggiungere la differenza. Un <span class="fa fa-exclamation-triangle " style="color:red"></span> su un campo di input segnala che l'isola di origine non produce abbastanza per rifornire completamente la rotta commerciale.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>Il menu delle rotte commerciali contiene una panoramica di tutte le rotte commerciali, ordinate per isola di origine. Clicca sull'intestazione di una colonna per ordinare diversamente. È possibile eliminare le rotte commerciali e regolare il loro carico lì.</p><br/>
<h6 class="font-weight-bold">Controllare le rotte di gioco</h6>
<p>Dopo aver importato un file di scambio con rotte di gioco e visite registrate, il menu delle rotte commerciali mostra due colonne in più:</p>
<ul class="pl-4 mb-2">
<li><b>Consumo max. tra le visite</b>: quanto consuma l'isola durante il più lungo degli ultimi cinque intervalli tra le visite a destinazione (t/min × minuti).</li>
<li><b>Utilizzo</b>: quel consumo, sommato su tutte le rotte del calcolatore che portano la merce sull'isola, in rapporto a quanto le rotte di gioco corrispondenti possono scaricare per visita.</li>
</ul>
<p><b>Punto rosso</b> (di solito oltre il 100 %): le navi non riescono a consegnare abbastanza per visita. Nel gioco, fai una di queste cose:</p>
<ul class="pl-4 mb-2">
<li>assegna alla merce più stive, usa navi con più stive oppure aggiungi navi o una seconda rotta;</li>
<li>accorcia il tempo tra le visite, per esempio con meno fermate.</li>
</ul>
<p class="mb-2">Nessun punto rosso compare finché la registrazione del magazzino mostra che l'isola è rifornita.</p>
<p><b>Punto giallo</b>: il rifornimento è a rischio. Il suggerimento indica la causa:</p>
<ul class="pl-4 mb-2">
<li><b>Scorta minima troppo bassa a destinazione</b>: aumentala.</li>
<li><b>Troppo poco da caricare all'origine</b>: produci di più lì, abbassa la sua scorta minima o alleggerisci le rotte concorrenti.</li>
<li><b>Il magazzino di destinazione era vuoto</b>: consegna di più per visita e controlla che l'origine abbia merce a sufficienza.</li>
</ul>
<p><b>Non disponibile</b>: passaci sopra con il mouse per vedere il motivo, per esempio troppe poche visite registrate. Dopo aver modificato rotte nel gioco, importa un nuovo file quando saranno state registrate altre visite.</p><br/>
<br/>

<h5>Disclaimer</h5>
<p>Il calcolatore è fornito senza garanzia di alcun tipo. Il lavoro NON è stato approvato da Ubisoft Mainz in alcun modo. Tutti gli asset dal gioco Anno 117 sono © di Ubisoft.</p><br/>
<p>Questi sono in particolare ma non esclusivamente tutte le icone, designatori e valori di consumo.</p><br/>

<p>Questo software è sotto licenza MIT.</p><br/>

<h5>Autore</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>Bug e miglioramenti</h5>
<span>Se si verificano bug o inconvenienti o se si desidera suggerire miglioramenti, unisciti al server Discord (vedi link sopra) o apri una Issue su GitHub (</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`,

        german:
            `<h5>Verwendung und Aufbau</h5>
<p>Trage die aktuelle Anzahl der Wohnhäuser pro Stufe in die oberste Reihe ein. Die Produktionsketten aktualisieren sich automatisch, sobald man das Eingabefeld verlässt. Es werden nur die benötigten Waren angezeigt.</p>
<p>Der Buchstabe in eckigen Klammern vor dem Einwohnernamen ist der <b>Hotkey</b> zum Fokussieren des Eingabefeldes. Dort kann man mit den Pfeiltasten die Anzahl erhöhen oder verringern.</p><br/>
<p>Die Reihe darunter zeigt die <b>Arbeitskraft</b>, die zum Betrieb aller Gebäude benötigt wird (aufgerundet auf die nächste vollständige Fabrik).</p><br/>
<p>Danach folgt eine <b>Übersicht der benötigten Waren</b>. Durch Klick auf die Überschrift kann jeder Abschnitt zusammengeklappt werden.</p><br/>
<p>Jede Kachel zeigt den Namen des Ware, ihr Icon, die Anzahl der gebauten / benötigten Gebäude und die Produktionsrate in Tonnen pro Minute. Die Anzahl der Gebäude hat, wenn aktiviert, zwei Dezimalstellen, um direkt die Menge der Überkapazitäten anzuzeigen. Am unteren Rand der Kachel wird der (benötigte) <b>Output der Fabrik</b> angezeigt (was im Ausgangslager der Fabrik erzeugt wird plus Überschuss).</p>
<p>Da <b>Baumaterialien</b> Zwischenprodukte mit Konsumgütern teilen, werden sie explizit aufgeführt (im Gegensatz zu Rechnern für frühere Anno-Teile), um die Produktion von Minen besser planen zu können. Die Anzahl der Fabriken muss manuell eingegeben werden.</p><br/>

<h5>Bevölkerungskonfiguration</h5>
<p>Der Button oben links bei den Bevölkerungsstufen öffnet ein separates Menü. Die Einwohner werden automatisch basierend auf der Anzahl der Wohnhäuser, Verbrauchseffekten und versorgten Bedürfnissen berechnet.</p>
<p>Die nach Kategorie gruppierten Bedürfnisse befinden sich unterhalb der Einwohner. Das Kontrollkästchen neben der Ware (ent-)sperrt das Bedürfnis. Durch Klick auf das Kontrollkästchen neben der Überschrift wird die gesamte Kategorie aktiviert oder deaktiviert. Das Marktplatz-Symbol öffnet die Produktionskettenübersicht.</p><br/>

<h5>Globale Einstellungen</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>Die Buttons rechts in der Navigationsleiste dienen der Verwaltung des Rechners. Sie schalten den Dark-Mode um, öffnen die Einstellungen, zeigen die Hilfe oder öffnen den Download-Dialog. In den Einstellungen können Sprache und die Menge der angezeigten Informationen angepasst werden. Im <b>Downloadbereich</b> kann die <b>Konfiguration</b> (Einstellungen, Inseln, Produktivität, Gebäude, ...) importiert und exportiert werden. Außerdem kann dieser Rechner heruntergeladen werden.</p><br/>

<h5>Warenkonfigurationsdialog</h5>
<p>Der Button oben links bei der Ware öffnet ein detaillierteres Menü. Dort können Items, Gebäude, Produktivität, Module, Effekte und Wasserversorgung angewendet oder eingegeben werden. Es werden nur Items aufgeführt, die Produktivität, Eingangswaren oder Arbeitskraft verändern oder Zusatzwaren bereitstellen. Items, die in keine der drei Kategorien fallen, sind der Übersichtlichkeit halber nicht enthalten. Außerdem werden in diesem Dialog Handelsrouten und Händler erstellt. Der Button <b>Ware davon beziehen</b> lässt die Fabrik diese Ware produzieren oder importiert die Ware von der ausgewählten Insel oder dem neutralen Händler (je nachdem, welchen Sie anklicken).</p><br/>


<h5>Verbrauchseffekte, Produktionsketten und Zusatzwaren-Items</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>Die Buttons befinden sich links in der Navigationsleiste.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>Der Effekt-Dialog ermöglicht die Anwendung von erforschten Technologien (global), Erhabenem Schutzherren-Effekt (global) und Ereignissen (pro Session oder Insel).</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>Der Schutzherren-Auswahldialog ermöglicht die Auswahl des Schutzherren und die Eingabe der Hingabe. Er zeigt den Bonus und die betroffenen Fabriken an.</p><br/>

<h5>Insel- und Handelsroutenverwaltung</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >Ausgewählte Insel</span> </div> <select name="islands" class="custom-select" ><option value="">Alle Inseln</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>Zuerst muss der <b>Inselverwaltungsdialog</b> durch Klick auf das Zahnrad geöffnet werden. Dort können neue Inseln erstellt werden. Nach dem Erstellen der ersten Insel erscheinen drei neue Bedienelemente in der Mitte der Navigationsleiste: Insel wechseln, Inselverwaltung öffnen und Handelsroutenverwaltung öffnen. Neue Inseln werden einer <b>Session</b> zugeordnet. Die Session beeinflusst, welche Bevölkerungsstufen, Fabriken, Items und Warenverbrauchseffekte angezeigt werden. Der Button <b>Alles löschen</b> setzt den Rechner auf den Ausgangszustand zurück.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>Handelsrouten werden erstellt</b> aus dem <b>Waren-Konfigurationsdialog</b>. Es gibt zwei Arten von Handelsrouten. Die erste Art sind Routen zum <b>passiven Wareneinkauf von Händlern</b>. Durch Klick auf den Button <b>Ware davon beziehen</b> wird der Bedarf für dieses Produkt von Händlern eingekauft. Die zweite Art sind Routen zum <b>Warentransfer zwischen Inseln</b>. Wie bei Zusatzwaren wird die zusätzliche Nachfrage auf der einen Seite erhöht und auf der anderen verringert. Beim Öffnen des Waren-Konfigurationsdialogs trägt der Rechner die <b>Überproduktion</b> in das Mengeneingabefeld für eine neue Handelsroute ein. Wenn sich Produktion oder Inselbedarf ändern, erscheinen Buttons neben geeigneten Handelsrouten, die das Hinzufügen der Differenz ermöglichen. Ein <span class="fa fa-exclamation-triangle " style="color:red"></span> bei einem Eingabefeld signalisiert, dass die Quellinsel nicht genug produziert, um die Handelsroute vollständig zu bedienen.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>Das Handelsroutenmenü enthält eine Übersicht aller Handelsrouten, sortiert nach der Quellinsel. Ein Klick auf eine Spaltenüberschrift sortiert anders. Dort können Handelsrouten gelöscht und ihre Transportmenge angepasst werden.</p><br/>
<h6 class="font-weight-bold">Spielrouten prüfen</h6>
<p>Nach dem Import einer Austauschdatei mit Spielrouten und aufgezeichneten Besuchen zeigt das Handelsroutenmenü zwei weitere Spalten:</p>
<ul class="pl-4 mb-2">
<li><b>Max. Verbrauch zwischen Besuchen</b>: was die Insel während der längsten der letzten fünf Pausen zwischen zwei Besuchen am Ziel verbraucht (t/min × Minuten).</li>
<li><b>Auslastung</b>: dieser Verbrauch, summiert über alle Rechnerrouten, die die Ware zur Insel bringen, im Verhältnis zu dem, was die passenden Spielrouten pro Besuch entladen können.</li>
</ul>
<p><b>Roter Punkt</b> (meist über 100 %): Die Schiffe können pro Besuch nicht genug liefern. Im Spiel hilft eines davon:</p>
<ul class="pl-4 mb-2">
<li>der Ware mehr Laderäume geben, Schiffe mit mehr Laderäumen einsetzen oder Schiffe bzw. eine zweite Route ergänzen;</li>
<li>die Zeit zwischen den Besuchen verkürzen, zum Beispiel durch weniger Stationen.</li>
</ul>
<p class="mb-2">Kein roter Punkt erscheint, solange die Lageraufzeichnung zeigt, dass die Insel versorgt wird.</p>
<p><b>Gelber Punkt</b>: Die Versorgung ist gefährdet. Der Tooltip nennt die Ursache:</p>
<ul class="pl-4 mb-2">
<li><b>Mindestbestand am Ziel zu niedrig</b>: erhöhen.</li>
<li><b>Zu wenig zum Laden an der Quelle</b>: dort mehr produzieren, den Mindestbestand senken oder konkurrierende Routen entlasten.</li>
<li><b>Lager am Ziel war leer</b>: pro Besuch mehr liefern und prüfen, ob die Quelle genug Waren hat.</li>
</ul>
<p><b>Nicht verfügbar</b>: Beim Überfahren mit der Maus erscheint der Grund, etwa zu wenige aufgezeichnete Besuche. Nach Änderungen an Routen im Spiel eine neue Datei importieren, sobald weitere Besuche aufgezeichnet wurden.</p><br/>
<br/>

<h5>Haftungsausschluss</h5>
<p>Der Rechner wird ohne jegliche Gewährleistung zur Verfügung gestellt. Die Arbeit wurde in KEINER Weise von Ubisoft Mainz unterstützt. Alle Assets aus dem Spiel Anno 117 sind © by Ubisoft.</p><br/>
<p>Dies betrifft insbesondere, aber nicht ausschließlich alle Icons, Bezeichnungen und Verbrauchswerte.</p><br/>

<p>Diese Software steht unter der MIT-Lizenz.</p><br/>

<h5>Autor</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>Fehler und Verbesserungen</h5>
<span>Um auf Fehler oder Unannehmlichkeiten hinzuweisen oder Verbesserungen vorzuschlagen, tritt dem Discord-Server bei (siehe Link oben) oder eröffne ein Issue auf GitHub (</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`,


        english:
            `<h5>Usage and Structure</h5>
<p>Enter the current of residences per level into the topmost row. The production chains will update automatically when one leaves the input field. Only the required goods are displayed.</p>
<p>The letter in square brackets before the resident's name is the <b>hotkey</b> to focus the input field. There, one can use the arrow keys to inc-/decrement the number.</p><br/>
<p>The row below displays the <b>workforce</b> that is required to run all buildings (rounded towards the next complete factory).</p><br/>
<p>Afterwards an <b>overview of the required goods</b> follows. Clicking the heading collapses each section.</p><br/>
<p>Each card displays the name of the good, its icon, the number of constructed / required buildings, and the production rate in tons per minute. The number of buildings has, if activated, two decimal places to directly show the amount of overcapacities. The bottom of the tile displays the (required) <b>output of the factory</b> (which are generated in the output storage of the factory plus excess goods).</p>
<p>Since <b>construction materials</b> share intermediate goods with consumables they are explicitly listed (unlike in calculators for previous Annos) to better plan the production of mines. The number of factories must be entered manually.</p><br/>

<h5>Population Configuration</h5>
<p>The button top left of the population levels opens a dedicated menu. The residents are automatically calculated based on the number of residences, consumption effects and supplied needs.</p>
<p>The needs grouped by category are below the residents. The checkbox next to the good (un-)lock the need. Clicking the checkbox next to the heading (un-)checks the whole category. The marketplace icon opens the production chain overview.</p><br/>

<h5>Global Settings</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>The buttons on the right of the navigation bar serve the purpose of managing the calculator. They toggle dark mode, open settings, show the help or open the download dialog. The language and the amount of displayed information can be adjusted in the settings. In the <b>download area</b> one can import and export the <b>configuration</b> (settings, islands, productivity, buildings, ...). Moreover, this calculator can be downloaded.</p><br/>

<h5>Good Configuration Dialog</h5>
<p>The button top left of the factory opens a more detailled menu. There, items, buildings, productivity, modules, effects and water supply can be applied or entered. It only lists items which change productivity, input goods or workforce and provide extra goods. Items that fall in neither of the three categories are not included for clarity. Apart from that, trade routes and traders are created in this dialog. The button <b>Obtain goods from</b> makes the factory produce that good, or imports the good from the selected island or neutral trader (depending on which one you click)</p><br/>


<h5>Consumption Effects, Production Chains, and Extra Goods Items</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>The buttons are found in the left of the navigation bar.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>The effect dialog lets you apply researched technologies (globally), Exalted Patron Effect (globally) and events (per session or island).</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>The patron selection dialog lets you apply the patron and enter the devotion. It displays the buff and affected factories.</p><br/>

<h5>Island and Trade Route Management</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >Selected Island</span> </div> <select name="islands" class="custom-select" ><option value="">All Islands</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>First, one must open the <b>island management dialog</b> by clicking the cogwheel. One can create new islands there. After creating the first island three new control elements show up in the center of the navigation bar: Switch island, open island management, and open trade route management. New islands are associated with a <b>session</b>. The session influences which population levels, factories, items and good consumption effects show up. The button <b>Delete All</b> resets the calculator to its initial state.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>Trade routes are created</b> from the <b>good configuration dialog</b>. There are two kinds of trade routes. The first kind are routes to <b>purchase goods passively from traders</b>. Clicking the <b>obtain goods from</b> button purchases the demand for this good from traders. The second kind are routes to <b>transfer goods between islands</b>. Like for extra goods, the extra demand is increased on one side and decreased on the other. When opening the factory configuration dialog, the calculator enters the <b>overproduction</b> into the amount input field for a new trade route. When production or island demand change, buttons show up next to suitable trade routes that allow to add the difference. A <span class="fa fa-exclamation-triangle " style="color:red"></span> on an input field signals that the source island does not produce enough to fully supply the trade route.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>The trade route menu contains an overview of all trade routes, sorted by source island. Click a column header to sort differently. One can delete trade routes and adjust their load there.</p><br/>
<h6 class="font-weight-bold">Checking game routes</h6>
<p>After importing an exchange file with game routes and recorded visits, the trade route menu shows two more columns:</p>
<ul class="pl-4 mb-2">
<li><b>Max. consumption between visits</b>: what the island consumes during the longest of the last five gaps between visits at the destination (t/min × minutes).</li>
<li><b>Utilization</b>: that consumption, added up over all calculator routes bringing the good to the island, as a share of what the matching game routes can unload per visit.</li>
</ul>
<p><b>Red dot</b> (usually above 100 %): the ships cannot deliver enough per visit. In the game, do one of these:</p>
<ul class="pl-4 mb-2">
<li>give the good more cargo slots, use ships with more slots, or add ships or a second route;</li>
<li>shorten the time between visits, for example with fewer stops.</li>
</ul>
<p class="mb-2">No red dot appears while the storage record shows that the island is being supplied.</p>
<p><b>Yellow dot</b>: supply is at risk. The tooltip names the cause:</p>
<ul class="pl-4 mb-2">
<li><b>Minimum stock at the destination too low</b>: raise it.</li>
<li><b>Too little to load at the source</b>: produce more there, lower its minimum stock, or take load off competing routes.</li>
<li><b>Destination storage ran empty</b>: deliver more per visit and check that the source has enough goods.</li>
</ul>
<p><b>Unavailable</b>: hover over it to see the reason, such as too few recorded visits. After changing routes in the game, import a new file once some further visits have been recorded.</p><br/>
<br/>

<h5>Disclaimer</h5>
<p>The calculator is provided without warranty of any kind. The work was NOT endorsed by Ubisoft Mainz in any kind. All the assets from Anno 117 game are © by Ubisoft.</p><br/>
<p>These are especially but not exclusively all icons, designators, and consumption values.</p><br/>

<p>This software is under the MIT license.</p><br/>

<h5>Author</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>Bugs and improvements</h5>
<span>If you encounter any bugs or inconveniences or if you want to suggest improvements, join the Discord server (see link above) or open an Issue on GitHub (</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`,

        french: `<h5>Utilisation et Structure</h5>
<p>Entrez le nombre actuel de résidences par niveau dans la ligne supérieure. Les chaînes de production se mettront à jour automatiquement lorsque vous quitterez le champ de saisie. Seuls les biens nécessaires sont affichés.</p>
<p>La lettre entre crochets avant le nom du résident est le <b>raccourci clavier</b> pour mettre le focus sur le champ de saisie. Là, vous pouvez utiliser les flèches du clavier pour augmenter ou diminuer le nombre.</p><br/>
<p>La ligne ci-dessous affiche la <b>main-d'œuvre</b> nécessaire pour faire fonctionner tous les bâtiments (arrondie à l'usine complète suivante).</p><br/>
<p>Ensuite, un <b>aperçu des biens requis</b> suit. En cliquant sur le titre, chaque section peut être réduite.</p><br/>
<p>Chaque carte affiche le nom du bien, son icône, le nombre de bâtiments construits/requis et le taux de production en tonnes par minute. Le nombre de bâtiments a, s'il est activé, deux décimales pour montrer directement la quantité de surcapacités. Le bas de la tuile affiche la <b>production de l'usine</b> (qui est générée dans le stockage de sortie de l'usine plus les biens excédentaires).</p>
<p>Étant donné que les <b>matériaux de construction</b> partagent des biens intermédiaires avec les consommables, ils sont explicitement listés (contrairement aux calculateurs pour les précédents Annos) pour mieux planifier la production des mines. Le nombre d'usines doit être saisi manuellement.</p><br/>

<h5>Configuration de la Population</h5>
<p>Le bouton en haut à gauche des niveaux de population ouvre un menu dédié. Les résidents sont automatiquement calculés en fonction du nombre de résidences, des effets de consommation et des besoins fournis.</p>
<p>Les besoins regroupés par catégorie se trouvent sous les résidents. La case à cocher à côté du bien (dé)verrouille le besoin. En cliquant sur la case à cocher à côté du titre, on (dé)coche toute la catégorie. L'icône du marché ouvre l'aperçu de la chaîne de production.</p><br/>

<h5>Paramètres Globaux</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>Les boutons à droite de la barre de navigation servent à gérer la calculatrice. Ils basculent le mode sombre, ouvrent les paramètres, affichent l'aide ou ouvrent le dialogue de téléchargement. La langue et la quantité d'informations affichées peuvent être ajustées dans les paramètres. Dans la <b>zone de téléchargement</b>, on peut importer et exporter la <b>configuration</b> (paramètres, îles, productivité, bâtiments, ...). De plus, cette calculatrice peut être téléchargée.</p><br/>

<h5>Dialogue de Configuration des Biens</h5>
<p>Le bouton en haut à gauche de l'usine ouvre un menu plus détaillé. Là, des objets, bâtiments, productivité, modules, effets et approvisionnement en eau peuvent être appliqués ou saisis. Il ne liste que les objets qui modifient la productivité, les biens d'entrée ou la main-d'œuvre et fournissent des biens supplémentaires. Les objets qui ne correspondent à aucune des trois catégories ne sont pas inclus pour plus de clarté. Par ailleurs, les routes commerciales et les marchands sont créés dans ce dialogue. Le bouton <b>Obtenir des marchandises de</b> fait produire ce bien par l'usine, ou importe le bien de l'île sélectionnée ou du marchand neutre (selon celui sur lequel vous cliquez).</p><br/>

<h5>Effets de Consommation, Chaînes de Production et Objets de Biens Supplémentaires</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>Les boutons se trouvent à gauche de la barre de navigation.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>Le dialogue des effets vous permet d'appliquer des technologies recherchées (globalement), l'Effet de Dieu Tutélaire Exalté (globalement) et des événements (par session ou île).</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>Le dialogue de sélection du dieu tutélaire vous permet d'appliquer le dieu tutélaire et de saisir la dévotion. Il affiche le bonus et les usines affectées.</p><br/>

<h5>Gestion des Îles et des Routes Commerciales</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >Île Sélectionnée</span> </div> <select name="islands" class="custom-select" ><option value="">Toutes les Îles</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>D'abord, il faut ouvrir le <b>dialogue de gestion des îles</b> en cliquant sur la roue dentée. On peut y créer de nouvelles îles. Après avoir créé la première île, trois nouveaux éléments de contrôle apparaissent au centre de la barre de navigation : Changer d'île, ouvrir la gestion des îles et ouvrir la gestion des routes commerciales. Les nouvelles îles sont associées à une <b>session</b>. La session influence quels niveaux de population, usines, objets et effets de consommation de biens apparaissent. Le bouton <b>Tout Supprimer</b> réinitialise la calculatrice à son état initial.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>Les routes commerciales sont créées</b> à partir du <b>dialogue de configuration des biens</b>. Il existe deux types de routes commerciales. Le premier type sont des routes pour <b>acheter des biens passivement auprès de marchands</b>. En cliquant sur le bouton <b>obtenir des marchandises de</b>, on achète la demande pour ce bien auprès de marchands. Le deuxième type sont des routes pour <b>transférer des biens entre îles</b>. Comme pour les biens supplémentaires, la demande supplémentaire est augmentée d'un côté et diminuée de l'autre. Lors de l'ouverture du dialogue de configuration d'usine, la calculatrice saisit la <b>surproduction</b> dans le champ de saisie de quantité pour une nouvelle route commerciale. Lorsque la production ou la demande de l'île changent, des boutons apparaissent à côté des routes commerciales appropriées qui permettent d'ajouter la différence. Un <span class="fa fa-exclamation-triangle " style="color:red"></span> sur un champ de saisie signale que l'île source ne produit pas assez pour approvisionner complètement la route commerciale.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>Le menu des routes commerciales contient un aperçu de toutes les routes commerciales, triées par île d'origine. Cliquez sur un en-tête de colonne pour trier autrement. On peut supprimer des routes commerciales et ajuster leur charge là.</p><br/>
<h6 class="font-weight-bold">Vérifier les routes du jeu</h6>
<p>Après l'import d'un fichier d'échange contenant des routes du jeu et des visites enregistrées, le menu des routes commerciales affiche deux colonnes de plus :</p>
<ul class="pl-4 mb-2">
<li><b>Consommation max. entre visites</b> : ce que l'île consomme pendant le plus long des cinq derniers intervalles entre deux visites à destination (t/min × minutes).</li>
<li><b>Utilisation</b> : cette consommation, additionnée sur toutes les routes du calculateur qui apportent la marchandise à l'île, rapportée à ce que les routes du jeu correspondantes peuvent décharger par visite.</li>
</ul>
<p><b>Point rouge</b> (en général au-delà de 100 %) : les navires ne peuvent pas livrer assez par visite. Dans le jeu, au choix :</p>
<ul class="pl-4 mb-2">
<li>attribuer plus de cales à la marchandise, utiliser des navires avec plus de cales, ou ajouter des navires ou une seconde route ;</li>
<li>raccourcir le temps entre les visites, par exemple avec moins d'escales.</li>
</ul>
<p class="mb-2">Aucun point rouge n'apparaît tant que l'historique des stocks montre que l'île est approvisionnée.</p>
<p><b>Point jaune</b> : l'approvisionnement est menacé. L'infobulle en indique la cause :</p>
<ul class="pl-4 mb-2">
<li><b>Stock minimum trop bas à destination</b> : augmentez-le.</li>
<li><b>Trop peu à charger à la source</b> : produisez-y davantage, abaissez son stock minimum ou soulagez les routes concurrentes.</li>
<li><b>Entrepôt de destination vide</b> : livrez plus par visite et vérifiez que la source a assez de marchandises.</li>
</ul>
<p><b>Indisponible</b> : survolez la mention pour en voir la raison, par exemple trop peu de visites enregistrées. Après avoir modifié des routes dans le jeu, importez un nouveau fichier une fois d'autres visites enregistrées.</p><br/>
<br/>

<h5>Avertissement</h5>
<p>La calculatrice est fournie sans garantie d'aucune sorte. Le travail n'a PAS été approuvé par Ubisoft Mainz de quelque manière que ce soit. Tous les éléments du jeu Anno 117 sont © d'Ubisoft.</p><br/>
<p>Il s'agit notamment mais pas exclusivement de toutes les icônes, désignateurs et valeurs de consommation.</p><br/>

<p>Ce logiciel est sous licence MIT.</p><br/>

<h5>Auteur</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>Bugs et améliorations</h5>
<span>Si vous rencontrez des bugs ou des désagréments ou si vous souhaitez suggérer des améliorations, rejoignez le serveur Discord (voir le lien ci-dessus) ou ouvrez une Issue sur GitHub (</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`,

        traditional_chinese:
                `<h5>使用方式與結構</h5>

<p>在最上方一列輸入每個等級的居住建築數量。當離開輸入欄位時，生產鏈會自動更新。僅顯示所需的貨物。</p>
<p>居民名稱前方括號內的字母是<b>快捷鍵</b>，用於聚焦該輸入欄位。在欄位中可以使用方向鍵來增加或減少數值。</p><br/>
<p>下方的列顯示運作所有建築所需的<b>勞動力</b>（向上取整至完整工廠數量）。</p><br/>
<p>接著會顯示<b>所需貨物總覽</b>。點擊標題可以摺疊各個區段。</p><br/>
<p>每張卡片顯示貨物名稱、生產貨物的圖示、已建造/所需的建築數量，以及以每分鐘噸數為單位的生產率。建築數量在啟用時會有兩位小數，可直接顯示超額產能的數量。卡片底部顯示工廠的（所需）<b>產出</b>（即工廠輸出倉庫中產生的貨物加上多餘貨物）。</p>
<p>由於<b>建築材料</b>與消耗品共享中間產物，因此會明確列出（不同於前幾代 Anno 的計算器），以便更好地規劃礦場的生產。工廠數量必須手動輸入。</p><br/>

<h5>人口配置</h5>
<p>人口等級左上方的按鈕會開啟專用選單。居民數量會根據居住建築數量、消費效果和已供應的需求自動計算。</p>
<p>需求會依類別分組顯示在居民下方。貨物旁的核取方塊可以鎖定或解鎖該需求。點擊標題旁的核取方塊可以勾選或取消勾選整個類別。市場圖示會開啟生產鏈總覽。</p><br/>

<h5>全域設定</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>導覽列右側的按鈕用於管理計算器。它們可以切換深色模式、開啟設定、顯示說明或開啟下載對話框。可以在設定中調整語言和顯示資訊的數量。在<b>下載區域</b>可以匯入和匯出<b>配置</b>（設定、島嶼、生產力、建築等）。此外，也可以下載此計算器。</p><br/>

<h5>貨物配置對話框</h5>
<p>工廠左上方的按鈕會開啟更詳細的選單。在那裡可以套用或輸入物品、建築、生產力、模組、效果和供水。它只列出會改變生產力、輸入貨物或勞動力，以及提供額外貨物的物品。不屬於這三類的物品為了清晰起見不包含在內。此外，貿易路線和貿易商也在此對話框中建立。<b>從以下取得貨物</b>按鈕會讓工廠生產該貨物，或從選定的島嶼或中立貿易商進口該貨物（取決於您點擊哪一個）。</p><br/>

<h5>消費效果、生產鏈和額外貨物物品</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>這些按鈕位於導覽列的左側。</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>效果對話框讓您套用已研究的技術（全域）、崇高守護神效果（全域）和事件（每個時段或島嶼）。</p><br/>

<span class="float-left btn-group bg-dark mr-2"> <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>守護神選擇對話框讓您套用守護神並輸入虔誠度。它會顯示增益效果和受影響的工廠。</p><br/>

<h5>島嶼和貿易路線管理</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >已選擇的島嶼</span> </div> <select name="islands" class="custom-select" ><option value="">所有島嶼</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>首先，必須點擊齒輪圖示開啟<b>島嶼管理對話框</b>。可以在那裡建立新島嶼。建立第一個島嶼後，導覽列中央會出現三個新的控制元素：切換島嶼、開啟島嶼管理和開啟貿易路線管理。新島嶼會與一個<b>時段</b>關聯。時段會影響顯示哪些人口等級、工廠、物品和貨物消費效果。<b>全部刪除</b>按鈕會將計算器重置為初始狀態。</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>貿易路線是從</b><b>貨物配置對話框</b><b>建立的</b>。有兩種貿易路線。第一種是<b>從貿易商被動購買貨物</b>的路線。點擊<b>從以下取得貨物</b>按鈕會從貿易商購買該貨物的需求量。第二種是<b>在島嶼之間運輸貨物</b>的路線。就像額外貨物一樣，額外需求會在一側增加，在另一側減少。開啟工廠配置對話框時，計算器會將<b>超額產量</b>輸入到新貿易路線的數量輸入欄位中。當生產或島嶼需求改變時，適合的貿易路線旁會出現按鈕，允許添加差額。輸入欄位上的<span class="fa fa-exclamation-triangle " style="color:red"></span>表示來源島嶼的產量不足以完全供應該貿易路線。</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>貿易路線選單包含所有貿易路線的總覽，按起點島嶼排序。點擊欄標題可變更排序。可以在那裡刪除貿易路線並調整其載貨量。</p><br/> <br/>
<h6 class="font-weight-bold">檢查遊戲路線</h6>
<p>匯入包含遊戲路線與到訪紀錄的交換檔案後，貿易路線選單會多顯示兩欄：</p>
<ul class="pl-4 mb-2">
<li><b>到訪間最大消耗</b>：目的地最近五次到訪間隔中最長的一次內，該島消耗的數量（噸/分鐘 × 分鐘）。</li>
<li><b>利用率</b>：將所有向該島運送此貨物的計算器路線的上述消耗相加，再與相符的遊戲路線每次到訪可卸載的量相比。</li>
</ul>
<p><b>紅點</b>（通常超過 100%）：船隻每次到訪運來的貨物不足。可在遊戲中採取以下任一措施：</p>
<ul class="pl-4 mb-2">
<li>為該貨物分配更多貨艙、使用貨艙更多的船隻，或增加船隻或第二條路線；</li>
<li>縮短到訪間隔，例如減少停靠站。</li>
</ul>
<p class="mb-2">只要倉庫紀錄顯示該島供應充足，就不會出現紅點。</p>
<p><b>黃點</b>：供應存在風險。提示訊息會說明原因：</p>
<ul class="pl-4 mb-2">
<li><b>目的地最低庫存過低</b>：提高最低庫存。</li>
<li><b>起點可裝載的貨物太少</b>：在起點增加產量、降低其最低庫存，或減輕競爭路線的負擔。</li>
<li><b>目的地倉庫曾經清空</b>：每次到訪運送更多貨物，並檢查起點貨物是否充足。</li>
</ul>
<p><b>無法使用</b>：將滑鼠停留在上面可查看原因，例如到訪紀錄太少。在遊戲中修改路線後，待記錄到更多到訪後再匯入新檔案。</p><br/>

<h5>免責聲明</h5>
<p>本計算器不提供任何形式的保證。此作品並未獲得 Ubisoft Mainz 的任何形式背書。所有來自 Anno 117 遊戲的素材版權歸 Ubisoft 所有。</p><br/>
<p>這些素材尤其包括但不限於所有圖示、名稱和消費數值。</p><br/>

<p>本軟體採用 MIT 授權條款。</p><br/>

<h5>作者</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>錯誤回報與改進建議</h5>
<span>如果您遇到任何錯誤或不便之處，或想建議改進，請加入 Discord 伺服器（見上方連結）或在 GitHub 上建立 Issue（</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>）</span>`,

        simplified_chinese: `<h5>使用方法和结构</h5>
<p>在顶部一行输入每个等级的当前住宅数量。当您离开输入字段时，生产链将自动更新。仅显示所需的商品。</p>
<p>居民名称前方括号中的字母是用于聚焦输入字段的<b>快捷键</b>。在那里，您可以使用箭头键来增加或减少数字。</p><br/>
<p>下面一行显示运营所有建筑所需的<b>劳动力</b>（向上舍入到下一个完整工厂）。</p><br/>
<p>接下来是<b>所需商品概览</b>。点击标题可以折叠每个部分。</p><br/>
<p>每个卡片显示商品名称、其图标、已建造/所需建筑数量以及每分钟吨数的生产速度。如果激活，建筑数量有两位小数，可以直接显示过剩产能的数量。卡片底部显示<b>工厂产出</b>（在工厂的成品仓库中生成的产量加上额外商品）。</p>
<p>由于<b>建筑材料</b>与消耗品共享中间商品，它们被明确列出（与以前的Anno计算器不同），以便更好地规划矿山生产。工厂数量必须手动输入。</p><br/>

<h5>人口配置</h5>
<p>人口等级左上角的按钮打开专用菜单。居民会根据住宅数量、消费效果和提供的需求自动计算。</p>
<p>按类别分组的需求位于居民下方。商品旁边的复选框（取消）锁定需求。点击标题旁边的复选框（取消）选中整个类别。市场图标打开生产链概览。</p><br/>

<h5>全局设置</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>导航栏右侧的按钮用于控制计算器。它们切换深色模式、打开设置、显示帮助或打开下载对话框。可以在选项中配置语言和显示信息的数量。在<b>下载区域</b>，您可以导入和导出<b>配置</b>（设置、岛屿、生产力、建筑等）。此外，还可以下载此计算器。</p><br/>

<h5>商品配置对话框</h5>
<p>工厂左上角的按钮打开更详细的菜单。在那里可以应用或输入物品、建筑、生产力、模块、效果和供水。它仅列出修改生产力、输入商品或劳动力并提供额外商品的物品。为了清晰起见，不属于这三个类别之一的物品不包括在内。此外，在此对话框中创建贸易路线和商人。<b>从此获取商品</b>按钮使工厂生产此商品或从所选岛屿或中立商人进口商品（取决于您点击的哪个）。</p><br/>

<h5>消费效果、生产链和额外商品物品</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>按钮位于导航栏左侧。</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>效果对话框允许您应用研究的技术（全局）、首席赞助人效果（全局）和事件（按会话或岛屿）。</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>赞助人选择对话框允许您应用赞助人并输入奉献值。它显示奖励和受影响的工厂。</p><br/>

<h5>岛屿和贸易路线管理</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >选定岛屿</span> </div> <select name="islands" class="custom-select" ><option value="">所有岛屿</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>首先需要通过点击齿轮打开<b>岛屿管理对话框</b>。在那里可以创建新岛屿。创建第一个岛屿后，导航栏中央会出现三个新控件：切换岛屿、打开岛屿管理和打开贸易路线管理。新岛屿与<b>会话</b>关联。会话影响显示哪些人口等级、工厂、物品和商品消费效果。<b>删除全部</b>按钮将计算器重置为初始状态。</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p><b>贸易路线</b>从<b>商品配置对话框</b>创建。有两种类型的贸易路线。第一种是<b>从商人被动购买商品</b>的路线。点击<b>从此获取商品</b>按钮会从商人购买对此商品的需求。第二种是<b>在岛屿之间转移商品</b>的路线。与额外商品类似，额外需求在一侧增加，在另一侧减少。打开工厂配置对话框时，计算器会将<b>过剩生产</b>输入到新贸易路线的数量输入字段中。当岛屿的生产或需求发生变化时，相应贸易路线旁边会出现按钮，允许您添加差额。输入字段中的<span class="fa fa-exclamation-triangle " style="color:red"></span>表示源岛屿生产不足，无法完全供应贸易路线。</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>贸易路线菜单包含所有贸易路线的概览，按起点岛屿排序。点击列标题可更改排序。在那里可以删除贸易路线并调整其货物。</p><br/>
<h6 class="font-weight-bold">检查游戏路线</h6>
<p>导入包含游戏路线和到访记录的交换文件后，贸易路线菜单会多显示两列：</p>
<ul class="pl-4 mb-2">
<li><b>到访间最大消耗</b>：目的地最近五次到访间隔中最长的一次内，该岛消耗的数量（吨/分钟 × 分钟）。</li>
<li><b>利用率</b>：将所有向该岛运送此货物的计算器路线的上述消耗相加，再与匹配的游戏路线每次到访可卸载的量相比。</li>
</ul>
<p><b>红点</b>（通常超过 100%）：船只每次到访运来的货物不够。可在游戏中采取以下任一措施：</p>
<ul class="pl-4 mb-2">
<li>为该货物分配更多货舱、使用货舱更多的船只，或增加船只或第二条路线；</li>
<li>缩短到访间隔，例如减少停靠站。</li>
</ul>
<p class="mb-2">只要仓库记录显示该岛供应充足，就不会出现红点。</p>
<p><b>黄点</b>：供应存在风险。提示信息会说明原因：</p>
<ul class="pl-4 mb-2">
<li><b>目的地最低库存过低</b>：提高最低库存。</li>
<li><b>起点可装载的货物太少</b>：在起点增加产量、降低其最低库存，或减轻竞争路线的负担。</li>
<li><b>目的地仓库曾经清空</b>：每次到访运送更多货物，并检查起点货物是否充足。</li>
</ul>
<p><b>不可用</b>：将鼠标悬停在上面可查看原因，例如到访记录太少。在游戏中修改路线后，待记录到更多到访后再导入新文件。</p><br/>
<br/>

<h5>免责声明</h5>
<p>计算器不提供任何保证。该作品未以任何方式获得Ubisoft Mainz的批准。Anno 117游戏中的所有资源均为Ubisoft©所有。</p><br/>
<p>特别是但不限于所有图标、指示符和消费值。</p><br/>

<p>此软件采用MIT许可证。</p><br/>

<h5>作者</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>错误和改进</h5>
<span>如果您遇到任何错误或不便，或者想建议改进，请加入Discord服务器（见上方链接）或在GitHub上创建Issue（</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>）</span>`,

        spanish: `<h5>Uso y Estructura</h5>
<p>Introduce el número actual de residencias por nivel en la fila superior. Las cadenas de producción se actualizarán automáticamente cuando salgas del campo de entrada. Solo se muestran los bienes necesarios.</p>
<p>La letra entre corchetes antes del nombre del residente es la <b>tecla de acceso rápido</b> para enfocar el campo de entrada. Allí puedes usar las teclas de flecha para aumentar o disminuir el número.</p><br/>
<p>La fila de abajo muestra la <b>mano de obra</b> necesaria para operar todos los edificios (redondeada a la siguiente fábrica completa).</p><br/>
<p>A continuación sigue una <b>visión general de los bienes necesarios</b>. Al hacer clic en el encabezado, cada sección se puede contraer.</p><br/>
<p>Cada tarjeta muestra el nombre del bien, su ícono, el número de edificios construidos/requeridos y la tasa de producción en toneladas por minuto. El número de edificios tiene, si está activado, dos decimales para mostrar directamente la cantidad de capacidad excedente. La parte inferior de la tarjeta muestra la <b>producción de la fábrica</b> (que se genera en el almacén de salida de la fábrica más bienes excedentes).</p>
<p>Dado que los <b>materiales de construcción</b> comparten bienes intermedios con consumibles, se enumeran explícitamente (a diferencia de las calculadoras para Anno anteriores) para planificar mejor la producción de minas. El número de fábricas debe introducirse manualmente.</p><br/>

<h5>Configuración de Población</h5>
<p>El botón en la esquina superior izquierda de los niveles de población abre un menú dedicado. Los residentes se calculan automáticamente en función del número de residencias, efectos de consumo y necesidades proporcionadas.</p>
<p>Las necesidades agrupadas por categorías están debajo de los residentes. La casilla de verificación junto al bien (des)bloquea la necesidad. Al hacer clic en la casilla de verificación junto al encabezado, se (des)marca toda la categoría. El ícono del mercado abre la visión general de la cadena de producción.</p><br/>

<h5>Configuración Global</h5>
<span class="btn-group bg-dark mr-2 float-left">
<button class="btn text-light"><span class="fa fa-adjust"> </span></button>
<button class="btn text-light"><span class="fa fa-cog"> </span></button>
<button class="btn text-light"><span class="fa fa-question-circle-o"> </span></button>
<button class="btn text-light"><span class="fa fa-download"> </span></button>
</span>
<p>Los botones a la derecha de la barra de navegación sirven para controlar la calculadora. Cambian el modo oscuro, abren la configuración, muestran la ayuda o abren el diálogo de descarga. El idioma y la cantidad de información mostrada se pueden configurar en las opciones. En el <b>área de descarga</b> puedes importar y exportar la <b>configuración</b> (ajustes, islas, productividad, edificios, ...). Además, esta calculadora se puede descargar.</p><br/>

<h5>Diálogo de Configuración de Bienes</h5>
<p>El botón en la esquina superior izquierda de la fábrica abre un menú más detallado. Allí se pueden aplicar o introducir artículos, edificios, productividad, módulos, efectos y suministro de agua. Solo enumera los artículos que modifican la productividad, los bienes de entrada o la mano de obra y proporcionan bienes adicionales. Los artículos que no pertenecen a ninguna de las tres categorías no se incluyen por claridad. Además, en este diálogo se crean rutas comerciales y comerciantes. El botón <b>Obtener bienes de</b> hace que la fábrica produzca este bien o importa el bien desde la isla seleccionada o desde un comerciante neutral (dependiendo de cuál hagas clic).</p><br/>

<h5>Efectos de Consumo, Cadenas de Producción y Artículos de Bienes Adicionales</h5>
<span class="btn-group bg-dark mr-2 float-left">
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#effects-dialog" class="icon-navbar" src="./icons/icon_2d_reward_buff_0.webp" />
    </button>
    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button>
</span>
<p>Los botones están a la izquierda en la barra de navegación.</p><br/>

<span class="btn-group bg-dark mr-2 float-left"><button type="button" class="btn"><img data-toggle="modal" data-target="#good-consumption-island-upgrade-dialog" class="icon-navbar" src="icons/icon_2d_reward_buff_0.webp" /></button></span>
<p>El diálogo de efectos permite aplicar tecnologías investigadas (globalmente), el Efecto del Patrón Principal (globalmente) y eventos (por sesión o isla).</p><br/>

<span class="float-left btn-group bg-dark mr-2">    <button type="button" class="btn">
        <img data-toggle="modal" data-target="#patron-selection-dialog" class="icon-navbar" src="./icons/icon_2d_religion_belief_0.webp" />
    </button></span>
<p>El diálogo de selección de patrón permite aplicar un patrón e introducir devoción. Muestra el bono y las fábricas afectadas.</p><br/>

<h5>Gestión de Islas y Rutas Comerciales</h5>
<div class="input-group mb-2" style=" max-width: 300px; "> <div class="input-group-prepend"> <span class="input-group-text" >Isla Seleccionada</span> </div> <select name="islands" class="custom-select" ><option value="">Todas las Islas</option></select> <div class="input-group-append"> <button class="btn btn-secondary" > <span class="fa fa-cog"> </span> </button> </div> </div>
<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img class="icon-navbar" src="icons/icon_2d_item_scope_global_islands_0.webp"> </button></span>
<p>Primero es necesario abrir el <b>diálogo de gestión de islas</b> haciendo clic en el engranaje. Allí puedes crear nuevas islas. Después de crear la primera isla, aparecen tres nuevos controles en el centro de la barra de navegación: Cambiar isla, abrir gestión de islas y abrir gestión de rutas comerciales. Las nuevas islas están vinculadas a una <b>sesión</b>. La sesión afecta qué niveles de población, fábricas, artículos y efectos de consumo de bienes se muestran. El botón <b>Eliminar Todo</b> restablece la calculadora al estado inicial.</p><br/>

<div class="float-left mr-2"> <button class="btn btn-light btn-sm" > <span class="fa fa-sliders"></span> </button> </div>
<p>Las <b>rutas comerciales se crean</b> desde el <b>diálogo de configuración de bienes</b>. Hay dos tipos de rutas comerciales. El primer tipo son las rutas para <b>comprar bienes pasivamente a comerciantes</b>. Al hacer clic en el botón <b>obtener bienes de</b> compra la demanda de este bien a los comerciantes. El segundo tipo son las rutas para <b>transferir bienes entre islas</b>. Similar a los bienes adicionales, la demanda adicional se incrementa en un lado y se reduce en el otro. Al abrir el diálogo de configuración de la fábrica, la calculadora introduce la <b>sobreproducción</b> en el campo de entrada de cantidad para la nueva ruta comercial. Cuando la producción o demanda de la isla cambian, aparecen botones junto a las rutas comerciales apropiadas que permiten agregar la diferencia. <span class="fa fa-exclamation-triangle " style="color:red"></span> en el campo de entrada indica que la isla de origen no está produciendo lo suficiente para abastecer completamente la ruta comercial.</p><br/>

<span class="float-left btn-group bg-dark mr-2"><button type="button" class="btn"> <img data-toggle="modal" data-target="#trade-routes-management-dialog" class="icon-navbar" src="icons/icon_trade_routes_0.webp"> </button></span>
<p>El menú de rutas comerciales contiene una visión general de todas las rutas comerciales, ordenadas por isla de origen. Haz clic en el encabezado de una columna para ordenar de otra forma. Allí puedes eliminar rutas comerciales y ajustar su carga.</p><br/>
<h6 class="font-weight-bold">Comprobar las rutas del juego</h6>
<p>Tras importar un archivo de intercambio con rutas del juego y visitas registradas, el menú de rutas comerciales muestra dos columnas más:</p>
<ul class="pl-4 mb-2">
<li><b>Consumo máx. entre visitas</b>: lo que la isla consume durante el más largo de los últimos cinco intervalos entre visitas en el destino (t/min × minutos).</li>
<li><b>Utilización</b>: ese consumo, sumado en todas las rutas de la calculadora que llevan el bien a la isla, en proporción a lo que las rutas del juego correspondientes pueden descargar por visita.</li>
</ul>
<p><b>Punto rojo</b> (normalmente por encima del 100 %): los barcos no pueden entregar suficiente por visita. En el juego, haz una de estas cosas:</p>
<ul class="pl-4 mb-2">
<li>asigna más bodegas al bien, usa barcos con más bodegas o añade barcos o una segunda ruta;</li>
<li>acorta el tiempo entre visitas, por ejemplo con menos paradas.</li>
</ul>
<p class="mb-2">No aparece ningún punto rojo mientras el registro del almacén muestre que la isla está abastecida.</p>
<p><b>Punto amarillo</b>: el suministro está en riesgo. La información emergente indica la causa:</p>
<ul class="pl-4 mb-2">
<li><b>Stock mínimo demasiado bajo en el destino</b>: auméntalo.</li>
<li><b>Demasiado poco que cargar en el origen</b>: produce más allí, reduce su stock mínimo o descarga las rutas que compiten.</li>
<li><b>El almacén de destino se quedó vacío</b>: entrega más por visita y comprueba que el origen tenga suficientes bienes.</li>
</ul>
<p><b>No disponible</b>: pasa el cursor por encima para ver el motivo, por ejemplo muy pocas visitas registradas. Después de cambiar rutas en el juego, importa un archivo nuevo cuando se hayan registrado más visitas.</p><br/>
<br/>

<h5>Descargo de Responsabilidad</h5>
<p>La calculadora se proporciona sin ninguna garantía. El trabajo NO ha sido aprobado por Ubisoft Mainz de ninguna manera. Todos los recursos del juego Anno 117 son © de Ubisoft.</p><br/>
<p>Esto incluye especialmente, pero no exclusivamente, todos los íconos, designadores y valores de consumo.</p><br/>

<p>Este software está bajo la licencia MIT.</p><br/>

<h5>Autor</h5>
<p>Nico Höllerich</p>
<p>hoellerich.nico@freenet.de</p><br/>

<h5>Errores y Mejoras</h5>
<span>Si encuentras algún error o inconveniente o si quieres sugerir mejoras, únete al servidor de Discord (ver enlace arriba) o abre un Issue en GitHub (</span><a href="https://github.com/anno-mods/anno-117-calculator/issues">https://github.com/anno-mods/anno-117-calculator/issues</a><span>)</span>`
    },

    gameConnectorDisconnected: {
        english: "Disconnected",
        french: "Déconnecté",
        polish: "Rozłączono",
        spanish: "Desconectado",
        italian: "Disconnesso",
        german: "Getrennt",
        brazilian: "Desconectado",
        russian: "Отключено",
        simplified_chinese: "已断开",
        traditional_chinese: "已斷開",
        japanese: "切断済み",
        korean: "연결 끊김"
    },
    gameConnectorConnecting: {
        english: "Connecting…",
        french: "Connexion…",
        polish: "Łączenie…",
        spanish: "Conectando…",
        italian: "Connessione…",
        german: "Verbinde…",
        brazilian: "Conectando…",
        russian: "Подключение…",
        simplified_chinese: "正在连接…",
        traditional_chinese: "正在連線…",
        japanese: "接続中…",
        korean: "연결 중…"
    },
    gameConnectorConnected: {
        english: "Connected",
        french: "Connecté",
        polish: "Połączono",
        spanish: "Conectado",
        italian: "Connesso",
        german: "Verbunden",
        brazilian: "Conectado",
        russian: "Подключено",
        simplified_chinese: "已连接",
        traditional_chinese: "已連線",
        japanese: "接続済み",
        korean: "연결됨"
    },
    gameConnectorReconnecting: {
        english: "Reconnecting…",
        french: "Reconnexion…",
        polish: "Ponowne łączenie…",
        spanish: "Reconectando…",
        italian: "Riconnessione…",
        german: "Verbindung wird wiederhergestellt…",
        brazilian: "Reconectando…",
        russian: "Переподключение…",
        simplified_chinese: "正在重新连接…",
        traditional_chinese: "正在重新連線…",
        japanese: "再接続中…",
        korean: "재연결 중…"
    },
    gameConnectorOffline: {
        english: "Offline",
        french: "Hors ligne",
        polish: "Offline",
        spanish: "Sin conexión",
        italian: "Offline",
        german: "Offline",
        brazilian: "Offline",
        russian: "Офлайн",
        simplified_chinese: "离线",
        traditional_chinese: "離線",
        japanese: "オフライン",
        korean: "오프라인"
    },
    gameConnectorSyncedProductivity: {
        english: "Live productivity from the game",
        french: "Productivité en direct du jeu",
        polish: "Wydajność na żywo z gry",
        spanish: "Productividad en vivo del juego",
        italian: "Produttività in tempo reale dal gioco",
        german: "Live-Produktivität aus dem Spiel",
        brazilian: "Produtividade ao vivo do jogo",
        russian: "Актуальная производительность из игры",
        simplified_chinese: "来自游戏的实时生产力",
        traditional_chinese: "來自遊戲的即時生產力",
        japanese: "ゲームからのライブ生産性",
        korean: "게임의 실시간 생산성"
    },
    gameConnectorDuplicateNameWarning: {
        english: "Duplicate island name reported by the game, not synced:",
        french: "Nom d'île en double signalé par le jeu, non synchronisé :",
        polish: "Zduplikowana nazwa wyspy zgłoszona przez grę, nie zsynchronizowano:",
        spanish: "Nombre de isla duplicado informado por el juego, no sincronizado:",
        italian: "Nome isola duplicato segnalato dal gioco, non sincronizzato:",
        german: "Doppelter Inselname vom Spiel gemeldet, nicht synchronisiert:",
        brazilian: "Nome de ilha duplicado reportado pelo jogo, não sincronizado:",
        russian: "Повторяющееся имя острова, полученное из игры, не синхронизировано:",
        simplified_chinese: "游戏报告的重复岛屿名称，未同步：",
        traditional_chinese: "遊戲回報的重複島嶼名稱，未同步：",
        japanese: "ゲームから報告された重複する島名、同期されていません：",
        korean: "게임에서 보고된 중복 섬 이름, 동기화되지 않음:"
    },
    villaItems: {
        english: "Villa items",
        french: "Objets de villa",
        polish: "Przedmioty willi",
        spanish: "Objetos de villa",
        italian: "Oggetti della villa",
        german: "Villa-Items",
        brazilian: "Itens de vila",
        russian: "Предметы виллы",
        simplified_chinese: "别墅物品",
        traditional_chinese: "別墅物品",
        japanese: "ヴィラのアイテム",
        korean: "빌라 아이템"
    },
    villaItemsOpen: {
        english: "Villa items",
        french: "Objets de villa",
        polish: "Przedmioty willi",
        spanish: "Objetos de villa",
        italian: "Oggetti della villa",
        german: "Villa-Items",
        brazilian: "Itens de vila",
        russian: "Предметы виллы",
        simplified_chinese: "别墅物品",
        traditional_chinese: "別墅物品",
        japanese: "ヴィラのアイテム",
        korean: "빌라 아이템"
    },
    villaItemsSearchPlaceholder: {
        english: "Items, effects, buildings",
        french: "Objets, effets, bâtiments",
        polish: "Przedmioty, efekty, budynki",
        spanish: "Objetos, efectos, edificios",
        italian: "Oggetti, effetti, edifici",
        german: "Items, Effekte, Gebäude",
        brazilian: "Itens, efeitos, edifícios",
        russian: "Предметы, эффекты, здания",
        simplified_chinese: "物品、效果、建筑",
        traditional_chinese: "物品、效果、建築",
        japanese: "アイテム、効果、建物",
        korean: "아이템, 효과, 건물"
    },
    villaItemsSearch: {
        english: "Search",
        french: "Rechercher",
        polish: "Szukaj",
        spanish: "Buscar",
        italian: "Cerca",
        german: "Suchen",
        brazilian: "Buscar",
        russian: "Поиск",
        simplified_chinese: "搜索",
        traditional_chinese: "搜尋",
        japanese: "検索",
        korean: "검색"
    },
    villaCoverage: {
        english: "Share of residences in range",
        french: "Part des résidences à portée",
        polish: "Udział domów w zasięgu",
        spanish: "Proporción de residencias al alcance",
        italian: "Quota di residenze nel raggio",
        german: "Anteil der Wohnhäuser in Reichweite",
        brazilian: "Parcela de residências ao alcance",
        russian: "Доля жилых домов в зоне действия",
        simplified_chinese: "范围内住宅占比",
        traditional_chinese: "範圍內住宅占比",
        japanese: "範囲内の住居の割合",
        korean: "범위 내 주거지 비율"
    },
    villaCoverageHint: {
        english: "Share of residences the villas reach. Scales the calculation of residence demand and residents. The values in the table stay raw.",
        french: "Part des résidences que les villas atteignent. Elle pondère le calcul des besoins et des résidents des résidences. Les valeurs du tableau restent brutes.",
        polish: "Udział domów, do których docierają wille. Skaluje obliczanie potrzeb i mieszkańców domów. Wartości w tabeli pozostają surowe.",
        spanish: "Proporción de residencias que alcanzan las villas. Escala el cálculo de las necesidades y los residentes de las residencias. Los valores de la tabla permanecen sin escalar.",
        italian: "Quota di residenze raggiunta dalle ville. Scala il calcolo dei bisogni e dei residenti delle residenze. I valori nella tabella restano grezzi.",
        german: "Anteil der Wohnhäuser, den die Villen erreichen. Skaliert die Berechnung der Bedürfnisse und Einwohner der Wohnhäuser. Die Werte in der Tabelle bleiben unskaliert.",
        brazilian: "Parcela das residências que as vilas alcançam. Escala o cálculo das necessidades e dos residentes das residências. Os valores da tabela permanecem brutos.",
        russian: "Доля жилых домов, до которых доходят виллы. Масштабирует расчёт потребностей и жителей домов. Значения в таблице остаются исходными.",
        simplified_chinese: "别墅覆盖的住宅占比。用于缩放住宅需求和居民的计算，表格中的数值保持原始值。",
        traditional_chinese: "別墅覆蓋的住宅占比。用於縮放住宅需求和居民的計算，表格中的數值保持原始值。",
        japanese: "ヴィラが届く住居の割合。住居の需要と住民数の計算に反映されます。表の値は元の値のままです。",
        korean: "빌라가 닿는 주거지의 비율입니다. 주거지 요구와 주민 계산에 반영되며 표의 값은 원래 값 그대로입니다."
    },
    villaColState: {
        english: "State: Off, Base, Boosted",
        french: "État : désactivé, base, amélioré",
        polish: "Stan: wyłączony, podstawowy, wzmocniony",
        spanish: "Estado: apagado, base, potenciado",
        italian: "Stato: spento, base, potenziato",
        german: "Zustand: Aus, Basis, Verstärkt",
        brazilian: "Estado: desligado, base, reforçado",
        russian: "Состояние: выкл., базовое, усиленное",
        simplified_chinese: "状态：关闭、基础、强化",
        traditional_chinese: "狀態：關閉、基礎、強化",
        japanese: "状態：オフ、基本、強化",
        korean: "상태: 끔, 기본, 강화"
    },
    villaColItem: {
        english: "Item",
        french: "Objet",
        polish: "Przedmiot",
        spanish: "Objeto",
        italian: "Oggetto",
        german: "Item",
        brazilian: "Item",
        russian: "Предмет",
        simplified_chinese: "物品",
        traditional_chinese: "物品",
        japanese: "アイテム",
        korean: "아이템"
    },
    villaColTargets: {
        english: "Target residences",
        french: "Résidences visées",
        polish: "Docelowe domy",
        spanish: "Residencias objetivo",
        italian: "Residenze interessate",
        german: "Betroffene Wohnhäuser",
        brazilian: "Residências alvo",
        russian: "Целевые жилые дома",
        simplified_chinese: "目标住宅",
        traditional_chinese: "目標住宅",
        japanese: "対象の住居",
        korean: "대상 주거지"
    },
    villaColConsumption: {
        english: "Consumption change",
        french: "Variation de consommation",
        polish: "Zmiana konsumpcji",
        spanish: "Cambio de consumo",
        italian: "Variazione del consumo",
        german: "Verbrauchsänderung",
        brazilian: "Mudança de consumo",
        russian: "Изменение потребления",
        simplified_chinese: "消耗变化",
        traditional_chinese: "消耗變化",
        japanese: "消費量の変化",
        korean: "소비량 변화"
    },
    villaColAdditional: {
        english: "Additional effects",
        french: "Effets supplémentaires",
        polish: "Dodatkowe efekty",
        spanish: "Efectos adicionales",
        italian: "Effetti aggiuntivi",
        german: "Zusätzliche Effekte",
        brazilian: "Efeitos adicionais",
        russian: "Дополнительные эффекты",
        simplified_chinese: "附加效果",
        traditional_chinese: "附加效果",
        japanese: "追加効果",
        korean: "추가 효과"
    },
    villaHeroicEffect: {
        english: "Island-wide effect",
        french: "Effet sur toute l'île",
        polish: "Efekt na całej wyspie",
        spanish: "Efecto en toda la isla",
        italian: "Effetto su tutta l'isola",
        german: "Inselweiter Effekt",
        brazilian: "Efeito em toda a ilha",
        russian: "Эффект на всём острове",
        simplified_chinese: "全岛效果",
        traditional_chinese: "全島效果",
        japanese: "島全体の効果",
        korean: "섬 전체 효과"
    },
    villaEffectOn: {
        english: "on",
        french: "activé",
        polish: "włączony",
        spanish: "activo",
        italian: "attivo",
        german: "an",
        brazilian: "ativo",
        russian: "вкл.",
        simplified_chinese: "开",
        traditional_chinese: "開",
        japanese: "オン",
        korean: "켜짐"
    },
    villaEffectOff: {
        english: "off",
        french: "désactivé",
        polish: "wyłączony",
        spanish: "inactivo",
        italian: "inattivo",
        german: "aus",
        brazilian: "inativo",
        russian: "выкл.",
        simplified_chinese: "关",
        traditional_chinese: "關",
        japanese: "オフ",
        korean: "꺼짐"
    },
    villaSortNone: {
        english: "Not sorted. Click to sort.",
        french: "Non trié. Cliquer pour trier.",
        polish: "Nie posortowano. Kliknij, aby sortować.",
        spanish: "Sin ordenar. Haz clic para ordenar.",
        italian: "Non ordinato. Clicca per ordinare.",
        german: "Nicht sortiert. Klicken zum Sortieren.",
        brazilian: "Não ordenado. Clique para ordenar.",
        russian: "Не отсортировано. Нажмите для сортировки.",
        simplified_chinese: "未排序。点击排序。",
        traditional_chinese: "未排序。點擊排序。",
        japanese: "未ソート。クリックで並べ替え。",
        korean: "정렬되지 않음. 클릭하여 정렬."
    },
    villaSortAscending: {
        english: "Sorted ascending. Click to reverse.",
        french: "Tri croissant. Cliquer pour inverser.",
        polish: "Sortowanie rosnące. Kliknij, aby odwrócić.",
        spanish: "Orden ascendente. Haz clic para invertir.",
        italian: "Ordine crescente. Clicca per invertire.",
        german: "Aufsteigend sortiert. Klicken zum Umkehren.",
        brazilian: "Ordem crescente. Clique para inverter.",
        russian: "По возрастанию. Нажмите, чтобы изменить порядок.",
        simplified_chinese: "升序。点击反转。",
        traditional_chinese: "升序。點擊反轉。",
        japanese: "昇順。クリックで逆順。",
        korean: "오름차순. 클릭하여 반대로."
    },
    villaSortDescending: {
        english: "Sorted descending. Click to reverse.",
        french: "Tri décroissant. Cliquer pour inverser.",
        polish: "Sortowanie malejące. Kliknij, aby odwrócić.",
        spanish: "Orden descendente. Haz clic para invertir.",
        italian: "Ordine decrescente. Clicca per invertire.",
        german: "Absteigend sortiert. Klicken zum Umkehren.",
        brazilian: "Ordem decrescente. Clique para inverter.",
        russian: "По убыванию. Нажмите, чтобы изменить порядок.",
        simplified_chinese: "降序。点击反转。",
        traditional_chinese: "降序。點擊反轉。",
        japanese: "降順。クリックで逆順。",
        korean: "내림차순. 클릭하여 반대로."
    },
    villaNoMatch: {
        english: "No villa item matches the search.",
        french: "Aucun objet de villa ne correspond à la recherche.",
        polish: "Żaden przedmiot willi nie pasuje do wyszukiwania.",
        spanish: "Ningún objeto de villa coincide con la búsqueda.",
        italian: "Nessun oggetto della villa corrisponde alla ricerca.",
        german: "Kein Villa-Item entspricht der Suche.",
        brazilian: "Nenhum item de vila corresponde à busca.",
        russian: "Ни один предмет виллы не соответствует поиску.",
        simplified_chinese: "没有符合搜索的别墅物品。",
        traditional_chinese: "沒有符合搜尋的別墅物品。",
        japanese: "検索に一致するヴィラのアイテムはありません。",
        korean: "검색과 일치하는 빌라 아이템이 없습니다."
    },
    villaNoValue: {
        english: "No value",
        french: "Aucune valeur",
        polish: "Brak wartości",
        spanish: "Sin valor",
        italian: "Nessun valore",
        german: "Kein Wert",
        brazilian: "Sem valor",
        russian: "Нет значения",
        simplified_chinese: "无数值",
        traditional_chinese: "無數值",
        japanese: "値なし",
        korean: "값 없음"
    },
    needTotals: {
        english: "Total of the needs that are switched on",
        french: "Total des besoins activés",
        polish: "Suma włączonych potrzeb",
        spanish: "Total de las necesidades activadas",
        italian: "Totale dei bisogni attivati",
        german: "Summe der aktivierten Bedürfnisse",
        brazilian: "Total das necessidades ativadas",
        russian: "Сумма включённых потребностей",
        simplified_chinese: "已启用需求的合计",
        traditional_chinese: "已啟用需求的合計",
        japanese: "有効な需要の合計",
        korean: "활성화된 요구의 합계"
    },
    needColDlc: {
        english: "DLC",
        french: "DLC",
        polish: "DLC",
        spanish: "DLC",
        italian: "DLC",
        german: "DLC",
        brazilian: "DLC",
        russian: "DLC",
        simplified_chinese: "DLC",
        traditional_chinese: "DLC",
        japanese: "DLC",
        korean: "DLC"
    },
    needColCoverage: {
        english: "Share of residences in range of the supply building",
        french: "Part des résidences à portée du bâtiment d'approvisionnement",
        polish: "Udział domów w zasięgu budynku zaopatrzenia",
        spanish: "Proporción de residencias al alcance del edificio de suministro",
        italian: "Quota di residenze nel raggio dell'edificio di approvvigionamento",
        german: "Anteil der Wohnhäuser in Reichweite des Versorgungsgebäudes",
        brazilian: "Parcela de residências ao alcance do edifício de abastecimento",
        russian: "Доля жилых домов в зоне действия здания снабжения",
        simplified_chinese: "供应建筑范围内的住宅占比",
        traditional_chinese: "供應建築範圍內的住宅占比",
        japanese: "供給建物の範囲内にある住居の割合",
        korean: "공급 건물 범위 내 주거지 비율"
    },
    boostSources: {
        english: "Boost sources",
        french: "Sources de bonus",
        polish: "Źródła bonusów",
        spanish: "Fuentes de bonificación",
        italian: "Fonti di bonus",
        german: "Bonusquellen",
        brazilian: "Fontes de bônus",
        russian: "Источники бонусов",
        simplified_chinese: "加成来源",
        traditional_chinese: "加成來源",
        japanese: "ボーナスの要因",
        korean: "보너스 출처"
    },
    rangeEffects: {
        english: "Range effects",
        french: "Effets de zone",
        polish: "Efekty obszarowe",
        spanish: "Efectos de área",
        italian: "Effetti ad area",
        german: "Bereichseffekte",
        brazilian: "Efeitos de Área",
        russian: "Эффекты по области",
        simplified_chinese: "范围效果",
        traditional_chinese: "區域效果",
        japanese: "範囲効果",
        korean: "지역 효과"
    },
    permanentEffects: {
        english: "Permanent effects",
        french: "Effets permanents",
        polish: "Efekty stałe",
        spanish: "Efectos permanentes",
        italian: "Effetti permanenti",
        german: "Dauerhafte Effekte",
        brazilian: "Efeitos permanentes",
        russian: "Постоянные эффекты",
        simplified_chinese: "永久效果",
        traditional_chinese: "永久效果",
        japanese: "恒久効果",
        korean: "영구 효과"
    },
    boostSourcesGuidance: {
        english: "Items are equipped per building. Range effects depend on a building nearby. Permanent effects come from research and wonders and are set in the Effects dialog.",
        french: "Les objets sont équipés par bâtiment. Les effets de zone dépendent d'un bâtiment à proximité. Les effets permanents proviennent des découvertes et des merveilles et se règlent dans la fenêtre des effets.",
        polish: "Przedmioty zakłada się na każdy budynek. Efekty obszarowe zależą od pobliskiego budynku. Efekty stałe pochodzą z odkryć i cudów i są ustawiane w oknie efektów.",
        spanish: "Los objetos se equipan por edificio. Los efectos de área dependen de un edificio cercano. Los efectos permanentes proceden de descubrimientos y maravillas y se ajustan en el cuadro de efectos.",
        italian: "Gli oggetti si equipaggiano per edificio. Gli effetti ad area dipendono da un edificio vicino. Gli effetti permanenti derivano da scoperte e meraviglie e si impostano nella finestra degli effetti.",
        german: "Items werden pro Gebäude ausgerüstet. Bereichseffekte hängen von einem Gebäude in der Nähe ab. Dauerhafte Effekte stammen aus Entdeckungen und Wundern und werden im Effekte-Dialog eingestellt.",
        brazilian: "Os itens são equipados por edifício. Os efeitos de área dependem de um edifício por perto. Os efeitos permanentes vêm de descobertas e maravilhas e são definidos na janela de efeitos.",
        russian: "Предметы экипируются на каждое здание. Эффекты по области зависят от близкого здания. Постоянные эффекты дают открытия и чудеса, их настраивают в окне эффектов.",
        simplified_chinese: "物品按建筑装备。范围效果取决于附近的建筑。永久效果来自发现和奇观，在效果对话框中设置。",
        traditional_chinese: "物品按建築裝備。區域效果取決於附近的建築。永久效果來自發現和奇觀，在效果對話框中設定。",
        japanese: "アイテムは建物ごとに装備します。範囲効果は近くの建物に左右されます。恒久効果は発見や驚異に由来し、効果ダイアログで設定します。",
        korean: "아이템은 건물마다 장착합니다. 지역 효과는 근처의 건물에 따라 달라집니다. 영구 효과는 발견과 불가사의에서 오며 효과 창에서 설정합니다."
    },
    boostSourcesActiveCount: {
        english: "Active sources",
        french: "Sources actives",
        polish: "Aktywne źródła",
        spanish: "Fuentes activas",
        italian: "Fonti attive",
        german: "Aktive Quellen",
        brazilian: "Fontes ativas",
        russian: "Активные источники",
        simplified_chinese: "生效的来源",
        traditional_chinese: "生效的來源",
        japanese: "有効な要因",
        korean: "활성 출처"
    },
    boostSourcesNet: {
        english: "Net boost from items and effects, before modules, aqueduct and fertility",
        french: "Bonus net des objets et des effets, avant modules, aqueduc et fertilité",
        polish: "Premia netto z przedmiotów i efektów, przed modułami, akweduktem i żyznością",
        spanish: "Bonificación neta de objetos y efectos, antes de módulos, acueducto y fertilidad",
        italian: "Bonus netto di oggetti ed effetti, prima di moduli, acquedotto e fertilità",
        german: "Nettobonus aus Items und Effekten, vor Modulen, Aquädukt und Fruchtbarkeit",
        brazilian: "Bônus líquido de itens e efeitos, antes de módulos, aqueduto e fertilidade",
        russian: "Чистый бонус от предметов и эффектов, до модулей, акведука и плодородия",
        simplified_chinese: "物品和效果的净加成，未计入模块、水渠和肥沃度",
        traditional_chinese: "物品和效果的淨加成，未計入模組、水渠和肥沃度",
        japanese: "アイテムと効果による純増分（モジュール、水道橋、肥沃度を除く）",
        korean: "아이템과 효과의 순수 보너스 (모듈, 수도교, 비옥도 제외)"
    },
    rangeEffectNeedsBuilding: {
        english: "Needs a building nearby",
        french: "Nécessite un bâtiment à proximité",
        polish: "Wymaga pobliskiego budynku",
        spanish: "Requiere un edificio cercano",
        italian: "Richiede un edificio vicino",
        german: "Benötigt ein Gebäude in der Nähe",
        brazilian: "Requer um edifício por perto",
        russian: "Требуется здание поблизости",
        simplified_chinese: "需要附近有对应建筑",
        traditional_chinese: "需要附近有對應建築",
        japanese: "近くに建物が必要です",
        korean: "근처에 건물이 필요합니다"
    },
    openEffectsDialog: {
        english: "Open the Effects dialog",
        french: "Ouvrir la fenêtre des effets",
        polish: "Otwórz okno efektów",
        spanish: "Abrir el cuadro de efectos",
        italian: "Apri la finestra degli effetti",
        german: "Effekte-Dialog öffnen",
        brazilian: "Abrir a janela de efeitos",
        russian: "Открыть окно эффектов",
        simplified_chinese: "打开效果对话框",
        traditional_chinese: "開啟效果對話框",
        japanese: "効果ダイアログを開く",
        korean: "효과 창 열기"
    },
    openPatronDialog: {
        english: "Open the patron dialog",
        french: "Ouvrir la fenêtre des patrons",
        polish: "Otwórz okno patronów",
        spanish: "Abrir el cuadro de patronos",
        italian: "Apri la finestra dei patroni",
        german: "Patron-Dialog öffnen",
        brazilian: "Abrir a janela de patronos",
        russian: "Открыть окно покровителей",
        simplified_chinese: "打开守护神对话框",
        traditional_chinese: "開啟守護神對話框",
        japanese: "守護神ダイアログを開く",
        korean: "수호신 창 열기"
    },
    boostBaseAddition: {
        english: "Adds to the base productivity",
        french: "S'ajoute à la productivité de base",
        polish: "Dodaje się do bazowej produktywności",
        spanish: "Se suma a la productividad base",
        italian: "Si somma alla produttività di base",
        german: "Wird zur Basisproduktivität addiert",
        brazilian: "Soma-se à produtividade base",
        russian: "Прибавляется к базовой производительности",
        simplified_chinese: "加到基础生产力上",
        traditional_chinese: "加到基礎生產力上",
        japanese: "基本生産性に加算されます",
        korean: "기본 생산성에 더해집니다"
    },
    boostTimeLimitedEffects: {
        english: "Time-limited effects",
        french: "Effets limités dans le temps",
        polish: "Efekty czasowe",
        spanish: "Efectos con duración limitada",
        italian: "Effetti a tempo",
        german: "Zeitlich begrenzte Effekte",
        brazilian: "Efeitos com tempo limitado",
        russian: "Временные эффекты",
        simplified_chinese: "限时效果",
        traditional_chinese: "限時效果",
        japanese: "期間限定の効果",
        korean: "시간제 효과"
    },
    boostSumOfUpgrades: {
        english: "Sum of upgrades",
        french: "Somme des améliorations",
        polish: "Suma ulepszeń",
        spanish: "Suma de mejoras",
        italian: "Somma dei miglioramenti",
        german: "Summe der Verbesserungen",
        brazilian: "Soma dos aprimoramentos",
        russian: "Сумма улучшений",
        simplified_chinese: "提升之和",
        traditional_chinese: "提升之和",
        japanese: "強化の合計",
        korean: "강화 합계"
    },
    productivityBreakdown: {
        english: "Productivity. Hover or focus for the calculation",
        french: "Productivité. Survoler ou donner le focus pour voir le calcul",
        polish: "Produktywność. Najedź kursorem lub ustaw fokus, aby zobaczyć obliczenie",
        spanish: "Productividad. Pasa el cursor o enfoca para ver el cálculo",
        italian: "Produttività. Passa il cursore o attiva il focus per vedere il calcolo",
        german: "Produktivität. Mit Maus oder Fokus erscheint die Berechnung",
        brazilian: "Produtividade. Passe o cursor ou foque para ver o cálculo",
        russian: "Производительность. Наведите курсор или фокус, чтобы увидеть расчёт",
        simplified_chinese: "生产力。悬停或聚焦可查看计算过程",
        traditional_chinese: "生產力。懸停或聚焦可查看計算過程",
        japanese: "生産性。ホバーまたはフォーカスで計算を表示",
        korean: "생산성. 마우스를 올리거나 포커스하면 계산을 표시합니다"
    },
    riverEmbankment: {
        english: "River embankment",
        french: "Berge de rivière",
        polish: "Brzeg rzeki",
        spanish: "Ribera del río",
        italian: "Sponda del fiume",
        german: "Flussufer",
        brazilian: "Margem do rio",
        russian: "Берег реки",
        simplified_chinese: "河岸",
        traditional_chinese: "河岸",
        japanese: "川岸",
        korean: "강둑"
    },
    tradeRequiredOffload: {
        english: "Max. consumption between visits",
        french: "Consommation max. entre visites",
        polish: "Maks. konsumpcja między wizytami",
        spanish: "Consumo máx. entre visitas",
        italian: "Consumo max. tra le visite",
        german: "Max. Verbrauch zwischen Besuchen",
        brazilian: "Consumo máx. entre visitas",
        russian: "Макс. потребление между заходами",
        simplified_chinese: "到访间最大消耗",
        traditional_chinese: "到訪間最大消耗",
        japanese: "訪問間の最大消費",
        korean: "방문 간 최대 소비량"
    },
    tradeUtilization: {
        english: "Utilization",
        french: "Utilisation",
        polish: "Wykorzystanie",
        spanish: "Utilización",
        italian: "Utilizzo",
        german: "Auslastung",
        brazilian: "Utilização",
        russian: "Загрузка",
        simplified_chinese: "利用率",
        traditional_chinese: "利用率",
        japanese: "利用率",
        korean: "이용률"
    },
    tradeUnavailable: {
        english: "Unavailable",
        french: "Indisponible",
        polish: "Niedostępne",
        spanish: "No disponible",
        italian: "Non disponibile",
        german: "Nicht verfügbar",
        brazilian: "Indisponível",
        russian: "Недоступно",
        simplified_chinese: "不可用",
        traditional_chinese: "無法使用",
        japanese: "利用不可",
        korean: "사용 불가"
    },
    tradeReasonNoEvidence: {
        english: "No imported game route matches this route.",
        french: "Aucune route du jeu importée ne correspond à cette route.",
        polish: "Żadna zaimportowana trasa gry nie pasuje do tej trasy.",
        spanish: "Ninguna ruta del juego importada coincide con esta ruta.",
        italian: "Nessuna rotta di gioco importata corrisponde a questa rotta.",
        german: "Keine importierte Spielroute passt zu dieser Route.",
        brazilian: "Nenhuma rota do jogo importada corresponde a esta rota.",
        russian: "Ни один импортированный игровой маршрут не соответствует этому маршруту.",
        simplified_chinese: "没有导入的游戏航线与此航线匹配。",
        traditional_chinese: "沒有匯入的遊戲航線與此航線相符。",
        japanese: "この航路に一致するインポート済みのゲーム航路がありません。",
        korean: "이 항로와 일치하는 가져온 게임 항로가 없습니다."
    },
    tradeReasonGaps: {
        english: "Fewer than %0 usable gaps between visits were recorded.",
        french: "Moins de %0 intervalles exploitables entre les visites ont été enregistrés.",
        polish: "Zarejestrowano mniej niż %0 użyteczne odstępy między wizytami.",
        spanish: "Se registraron menos de %0 intervalos utilizables entre visitas.",
        italian: "Sono stati registrati meno di %0 intervalli utilizzabili tra le visite.",
        german: "Es wurden weniger als %0 verwertbare Abstände zwischen Besuchen aufgezeichnet.",
        brazilian: "Foram registrados menos de %0 intervalos utilizáveis entre visitas.",
        russian: "Записано менее %0 пригодных интервалов между заходами.",
        simplified_chinese: "记录的可用到访间隔少于%0个。",
        traditional_chinese: "記錄的可用到訪間隔少於%0個。",
        japanese: "利用可能な訪問間隔が%0回分未満です。",
        korean: "사용 가능한 방문 간격이 %0개 미만입니다."
    },
    tradeReasonClock: {
        english: "The visit times use different clocks.",
        french: "Les heures de visite utilisent des horloges différentes.",
        polish: "Czasy wizyt używają różnych zegarów.",
        spanish: "Los tiempos de visita usan relojes distintos.",
        italian: "I tempi delle visite usano orologi diversi.",
        german: "Die Besuchszeiten verwenden verschiedene Uhren.",
        brazilian: "Os tempos de visita usam relógios diferentes.",
        russian: "Время заходов использует разные часы.",
        simplified_chinese: "到访时间使用了不同的时钟。",
        traditional_chinese: "到訪時間使用了不同的時鐘。",
        japanese: "訪問時刻が異なる時計を使用しています。",
        korean: "방문 시간이 서로 다른 시계를 사용합니다."
    },
    tradeReasonShip: {
        english: "The ship type or its cargo slots are not supported.",
        french: "Le type de navire ou ses emplacements de cargaison ne sont pas pris en charge.",
        polish: "Typ statku lub jego miejsca ładunkowe nie są obsługiwane.",
        spanish: "El tipo de barco o sus espacios de carga no son compatibles.",
        italian: "Il tipo di nave o i suoi slot di carico non sono supportati.",
        german: "Der Schiffstyp oder seine Frachtplätze werden nicht unterstützt.",
        brazilian: "O tipo de navio ou seus espaços de carga não são suportados.",
        russian: "Тип корабля или его грузовые ячейки не поддерживаются.",
        simplified_chinese: "不支持该船型或其货舱。",
        traditional_chinese: "不支援該船型或其貨艙。",
        japanese: "この船の種類または貨物スロットには対応していません。",
        korean: "이 선박 종류나 화물 칸은 지원되지 않습니다."
    },
    tradeReasonAmbiguous: {
        english: "The island is visited at several stops with different amounts.",
        french: "L'île est visitée à plusieurs arrêts avec des quantités différentes.",
        polish: "Wyspa jest odwiedzana na kilku przystankach z różnymi ilościami.",
        spanish: "La isla se visita en varias paradas con cantidades distintas.",
        italian: "L'isola viene visitata in più fermate con quantità diverse.",
        german: "Die Insel wird an mehreren Stopps mit unterschiedlichen Mengen angefahren.",
        brazilian: "A ilha é visitada em várias paradas com quantidades diferentes.",
        russian: "Остров посещается на нескольких остановках с разными количествами.",
        simplified_chinese: "该岛屿在多个停靠点被访问且数量不同。",
        traditional_chinese: "該島嶼在多個停靠點被訪問且數量不同。",
        japanese: "この島は複数の停泊所で異なる量で訪問されます。",
        korean: "이 섬은 여러 정박지에서 서로 다른 수량으로 방문됩니다."
    },
    tradeReasonNoShips: {
        english: "The game route has no ships.",
        french: "La route du jeu n'a pas de navires.",
        polish: "Trasa gry nie ma statków.",
        spanish: "La ruta del juego no tiene barcos.",
        italian: "La rotta di gioco non ha navi.",
        german: "Die Spielroute hat keine Schiffe.",
        brazilian: "A rota do jogo não tem navios.",
        russian: "У игрового маршрута нет кораблей.",
        simplified_chinese: "该游戏航线没有船只。",
        traditional_chinese: "該遊戲航線沒有船隻。",
        japanese: "このゲーム航路には船がありません。",
        korean: "이 게임 항로에는 선박이 없습니다."
    },
    tradeTipOffload: {
        english: "Goods the destination consumes during the longest gap between visits: %1 min × %2 t/min = %0 t (estimated from recorded visits). Unloaded per visit: %3.",
        french: "Marchandises consommées par la destination pendant l'intervalle le plus long entre deux visites : %1 min × %2 t/min = %0 t (estimé d'après les visites enregistrées). Déchargé par visite : %3.",
        polish: "Towary zużywane przez cel podczas najdłuższego odstępu między wizytami: %1 min × %2 t/min = %0 t (szacunek z zarejestrowanych wizyt). Wyładowano na wizytę: %3.",
        spanish: "Mercancías que consume el destino durante el intervalo más largo entre visitas: %1 min × %2 t/min = %0 t (estimado a partir de las visitas registradas). Descargado por visita: %3.",
        italian: "Merci consumate dalla destinazione durante l'intervallo più lungo tra le visite: %1 min × %2 t/min = %0 t (stima dalle visite registrate). Scaricato per visita: %3.",
        german: "Waren, die das Ziel während der längsten Lücke zwischen Besuchen verbraucht: %1 min × %2 t/min = %0 t (geschätzt aus aufgezeichneten Besuchen). Entladen pro Besuch: %3.",
        brazilian: "Mercadorias que o destino consome durante o maior intervalo entre visitas: %1 min × %2 t/min = %0 t (estimado a partir das visitas registradas). Descarregado por visita: %3.",
        russian: "Товары, которые пункт назначения расходует за самый длинный интервал между заходами: %1 мин × %2 т/мин = %0 т (оценка по записанным заходам). Выгружено за заход: %3.",
        simplified_chinese: "目的地在两次到访之间最长间隔内消耗的货物：%1 分钟 × %2 吨/分钟 = %0 吨（根据记录的到访估算）。每次到访实际卸货：%3。",
        traditional_chinese: "目的地在兩次到訪之間最長間隔內消耗的貨物：%1 分鐘 × %2 噸/分鐘 = %0 噸（根據記錄的到訪估算）。每次到訪實際卸貨：%3。",
        japanese: "訪問間の最長の間隔で目的地が消費する商品：%1 分 × %2 t/分 = %0 t（記録された訪問からの推定）。1回あたりの荷下ろし量：%3。",
        korean: "방문 사이 가장 긴 간격 동안 목적지가 소비하는 물품: %1분 × %2 t/분 = %0 t(기록된 방문에서 추정). 방문당 하역량: %3."
    },
    tradeTipCapacity: {
        english: "Capacity of the matched game routes: %0 t per visit (%1 ships, all ships of these routes added together). Utilization: %2 %.",
        french: "Capacité des routes du jeu correspondantes : %0 t par visite (%1 navires, tous les navires de ces routes additionnés). Utilisation : %2 %.",
        polish: "Pojemność dopasowanych tras gry: %0 t na wizytę (%1 statków, wszystkie statki tych tras zsumowane). Wykorzystanie: %2 %.",
        spanish: "Capacidad de las rutas del juego coincidentes: %0 t por visita (%1 barcos, sumados todos los barcos de estas rutas). Utilización: %2 %.",
        italian: "Capacità delle rotte di gioco corrispondenti: %0 t per visita (%1 navi, tutte le navi di queste rotte sommate). Utilizzo: %2 %.",
        german: "Kapazität der zugeordneten Spielrouten: %0 t pro Besuch (%1 Schiffe, alle Schiffe dieser Routen zusammengerechnet). Auslastung: %2 %.",
        brazilian: "Capacidade das rotas do jogo correspondentes: %0 t por visita (%1 navios, todos os navios dessas rotas somados). Utilização: %2 %.",
        russian: "Вместимость подходящих игровых маршрутов: %0 т за заход (%1 кораблей, все корабли этих маршрутов суммируются). Загрузка: %2 %.",
        simplified_chinese: "匹配的游戏航线运力：每次到访 %0 吨（%1 艘船，这些航线的所有船只合计）。利用率：%2%。",
        traditional_chinese: "相符的遊戲航線運力：每次到訪 %0 噸（%1 艘船，這些航線的所有船隻合計）。利用率：%2%。",
        japanese: "一致するゲーム航路の輸送能力：1回の訪問あたり %0 t（船 %1 隻、これらの航路の全船を合算）。利用率：%2 %。",
        korean: "일치하는 게임 항로의 적재 용량: 방문당 %0 t(선박 %1척, 이 항로들의 모든 선박 합산). 이용률: %2 %."
    },
    tradeTipRed: {
        english: "The required offload of %0 t exceeds the capacity of %1 t per visit (%2 %).",
        french: "Le déchargement requis de %0 t dépasse la capacité de %1 t par visite (%2 %).",
        polish: "Wymagany wyładunek %0 t przekracza pojemność %1 t na wizytę (%2 %).",
        spanish: "La descarga necesaria de %0 t supera la capacidad de %1 t por visita (%2 %).",
        italian: "Lo scarico necessario di %0 t supera la capacità di %1 t per visita (%2 %).",
        german: "Die benötigte Entladung von %0 t übersteigt die Kapazität von %1 t pro Besuch (%2 %).",
        brazilian: "A descarga necessária de %0 t excede a capacidade de %1 t por visita (%2 %).",
        russian: "Требуемая разгрузка %0 т превышает вместимость %1 т за заход (%2 %).",
        simplified_chinese: "所需卸货量 %0 吨超过每次到访的运力 %1 吨（%2%）。",
        traditional_chinese: "所需卸貨量 %0 噸超過每次到訪的運力 %1 噸（%2%）。",
        japanese: "必要な荷下ろし量 %0 t が1回あたりの輸送能力 %1 t を超えています（%2 %）。",
        korean: "필요 하역량 %0 t가 방문당 적재 용량 %1 t를 초과합니다(%2 %)."
    },
    tradeTipMinimumStock: {
        english: "The minimum stock of %0 t at %1 is below the %2 t needed between two visits, so the stock left after loading cannot bridge the gap.",
        french: "Le stock minimum de %0 t à %1 est inférieur aux %2 t nécessaires entre deux visites : le stock restant après le chargement ne couvre pas l'intervalle.",
        polish: "Minimalny zapas %0 t w %1 jest mniejszy niż %2 t potrzebne między dwiema wizytami, więc zapas po załadunku nie pokryje odstępu.",
        spanish: "El stock mínimo de %0 t en %1 es inferior a las %2 t necesarias entre dos visitas, por lo que el stock restante tras la carga no cubre el intervalo.",
        italian: "La scorta minima di %0 t a %1 è inferiore alle %2 t necessarie tra due visite, quindi la scorta rimasta dopo il carico non copre l'intervallo.",
        german: "Der Mindestbestand von %0 t bei %1 liegt unter den %2 t, die zwischen zwei Besuchen nötig sind; der Bestand nach dem Beladen überbrückt die Lücke nicht.",
        brazilian: "O estoque mínimo de %0 t em %1 é menor que as %2 t necessárias entre duas visitas, então o estoque restante após o carregamento não cobre o intervalo.",
        russian: "Минимальный запас %0 т на %1 меньше %2 т, нужных между двумя заходами, поэтому остатка после погрузки не хватит на интервал.",
        simplified_chinese: "%1 的最低库存 %0 吨低于两次到访之间所需的 %2 吨，装货后剩余库存无法覆盖间隔。",
        traditional_chinese: "%1 的最低庫存 %0 噸低於兩次到訪之間所需的 %2 噸，裝貨後剩餘庫存無法涵蓋間隔。",
        japanese: "%1 の最低在庫 %0 t は、2回の訪問の間に必要な %2 t を下回っており、積み込み後の在庫では間隔を埋められません。",
        korean: "%1의 최소 재고 %0 t가 두 방문 사이에 필요한 %2 t보다 적어, 적재 후 남은 재고로는 간격을 메울 수 없습니다."
    },
    tradeTipPool: {
        english: "At %0 the stock above the minimum stock was at most %1 t, but %2 t must be loaded there per round.",
        french: "À %0, le stock au-dessus du stock minimum était d'au plus %1 t, mais %2 t doivent y être chargées par tour.",
        polish: "W %0 zapas ponad minimum wynosił najwyżej %1 t, a trzeba tam załadować %2 t na rundę.",
        spanish: "En %0 el stock por encima del mínimo fue como máximo de %1 t, pero hay que cargar %2 t por ronda.",
        italian: "A %0 la scorta sopra il minimo era al massimo di %1 t, ma devono esserne caricate %2 t per giro.",
        german: "Bei %0 lag der Bestand über dem Mindestbestand höchstens bei %1 t, es müssen dort aber %2 t pro Runde geladen werden.",
        brazilian: "Em %0 o estoque acima do mínimo foi de no máximo %1 t, mas é preciso carregar %2 t por rodada.",
        russian: "На %0 запас сверх минимального составлял не более %1 т, а за круг нужно погрузить %2 т.",
        simplified_chinese: "%0 处高于最低库存的库存最多为 %1 吨，但每轮需在此装载 %2 吨。",
        traditional_chinese: "%0 處高於最低庫存的庫存最多為 %1 噸，但每輪需在此裝載 %2 噸。",
        japanese: "%0 では最低在庫を超える在庫は最大 %1 t でしたが、1周あたり %2 t を積み込む必要があります。",
        korean: "%0에서 최소 재고를 넘는 재고는 최대 %1 t였지만, 한 바퀴에 %2 t를 적재해야 합니다."
    },
    tradeTipCompeting: {
        english: "Competing routes: %0",
        french: "Routes concurrentes : %0",
        polish: "Konkurencyjne trasy: %0",
        spanish: "Rutas competidoras: %0",
        italian: "Rotte concorrenti: %0",
        german: "Konkurrierende Routen: %0",
        brazilian: "Rotas concorrentes: %0",
        russian: "Конкурирующие маршруты: %0",
        simplified_chinese: "竞争的航线：%0",
        traditional_chinese: "競爭的航線：%0",
        japanese: "競合する航路：%0",
        korean: "경쟁하는 항로: %0"
    },
    tradeTipStorage: {
        english: "The storage at %0 dropped to zero in the recorded history while only %1 t were unloaded per visit; %2 t are required.",
        french: "Le stock à %0 est tombé à zéro dans l'historique enregistré alors que seulement %1 t ont été déchargées par visite ; %2 t sont nécessaires.",
        polish: "Magazyn w %0 spadł do zera w zapisanej historii, a wyładowywano tylko %1 t na wizytę; potrzeba %2 t.",
        spanish: "El almacén en %0 cayó a cero en el historial registrado mientras solo se descargaron %1 t por visita; se necesitan %2 t.",
        italian: "Il magazzino a %0 è sceso a zero nello storico registrato mentre venivano scaricate solo %1 t per visita; ne servono %2 t.",
        german: "Das Lager bei %0 fiel im aufgezeichneten Verlauf auf null, während nur %1 t pro Besuch entladen wurden; nötig sind %2 t.",
        brazilian: "O armazém em %0 caiu a zero no histórico registrado enquanto apenas %1 t foram descarregadas por visita; são necessárias %2 t.",
        russian: "Склад на %0 опустел в записанной истории, при этом за заход выгружалось лишь %1 т; нужно %2 т.",
        simplified_chinese: "%0 的库存在记录的历史中降至零，而每次到访仅卸货 %1 吨；需要 %2 吨。",
        traditional_chinese: "%0 的庫存在記錄的歷史中降至零，而每次到訪僅卸貨 %1 噸；需要 %2 噸。",
        japanese: "%0 の倉庫は記録された履歴で空になりましたが、1回の訪問で荷下ろしされたのは %1 t のみです。必要量は %2 t です。",
        korean: "%0의 창고가 기록된 기록에서 0이 되었으며 방문당 %1 t만 하역되었습니다. %2 t가 필요합니다."
    },
    tradeGameRoutes: {
        english: "Game routes",
        french: "Routes du jeu",
        polish: "Trasy z gry",
        spanish: "Rutas del juego",
        italian: "Rotte di gioco",
        german: "Spielrouten",
        brazilian: "Rotas do jogo",
        russian: "Игровые маршруты",
        simplified_chinese: "游戏航线",
        traditional_chinese: "遊戲航線",
        japanese: "ゲーム内航路",
        korean: "게임 항로"
    },
    tradeCalculatorRoutes: {
        english: "Calculator routes",
        french: "Routes du calculateur",
        polish: "Trasy kalkulatora",
        spanish: "Rutas de la calculadora",
        italian: "Rotte del calcolatore",
        german: "Rechner-Routen",
        brazilian: "Rotas da calculadora",
        russian: "Маршруты калькулятора",
        simplified_chinese: "计算器航线",
        traditional_chinese: "計算器航線",
        japanese: "計算ツールの航路",
        korean: "계산기 항로"
    },
    tradeFilterIsland: {
        english: "Island",
        french: "Île",
        polish: "Wyspa",
        spanish: "Isla",
        italian: "Isola",
        german: "Insel",
        brazilian: "Ilha",
        russian: "Остров",
        simplified_chinese: "岛屿",
        traditional_chinese: "島嶼",
        japanese: "島",
        korean: "섬"
    },
    tradeFilterGood: {
        english: "Good",
        french: "Marchandise",
        polish: "Towar",
        spanish: "Mercancía",
        italian: "Merce",
        german: "Ware",
        brazilian: "Mercadoria",
        russian: "Товар",
        simplified_chinese: "商品",
        traditional_chinese: "商品",
        japanese: "商品",
        korean: "상품"
    },
    tradeNoFilter: {
        english: "No filter",
        french: "Aucun filtre",
        polish: "Brak filtra",
        spanish: "Sin filtro",
        italian: "Nessun filtro",
        german: "Kein Filter",
        brazilian: "Sem filtro",
        russian: "Без фильтра",
        simplified_chinese: "无筛选",
        traditional_chinese: "無篩選",
        japanese: "フィルターなし",
        korean: "필터 없음"
    },
    tradeWarningsOnly: {
        english: "Only routes with warnings",
        french: "Uniquement les routes avec avertissements",
        polish: "Tylko trasy z ostrzeżeniami",
        spanish: "Solo rutas con advertencias",
        italian: "Solo rotte con avvisi",
        german: "Nur Routen mit Warnungen",
        brazilian: "Somente rotas com avisos",
        russian: "Только маршруты с предупреждениями",
        simplified_chinese: "仅显示有警告的航线",
        traditional_chinese: "僅顯示有警告的航線",
        japanese: "警告のある航路のみ",
        korean: "경고가 있는 항로만"
    },
    tradeRecomputeShares: {
        english: "Recompute shares",
        french: "Recalculer les parts",
        polish: "Przelicz udziały",
        spanish: "Recalcular cuotas",
        italian: "Ricalcola le quote",
        german: "Anteile neu berechnen",
        brazilian: "Recalcular participações",
        russian: "Пересчитать доли",
        simplified_chinese: "重新计算份额",
        traditional_chinese: "重新計算份額",
        japanese: "配分を再計算",
        korean: "배분 다시 계산"
    },
    tradeRecomputeSharesHint: {
        english: "Splits the demand of each island that has several supplying routes by the production of the sources: the default supplier stays as it is, the other routes get fixed amounts that follow the sources' production. Replaces fixed amounts set by hand on those routes.",
        french: "Répartit la demande de chaque île ayant plusieurs routes d'approvisionnement selon la production des sources : le fournisseur par défaut reste inchangé, les autres routes reçoivent des quantités fixes selon la production des sources. Remplace les quantités fixes saisies à la main sur ces routes.",
        polish: "Dzieli zapotrzebowanie każdej wyspy z kilkoma trasami zaopatrzenia według produkcji źródeł: domyślny dostawca pozostaje bez zmian, pozostałe trasy dostają stałe ilości zależne od produkcji źródeł. Zastępuje ręcznie ustawione stałe ilości na tych trasach.",
        spanish: "Reparte la demanda de cada isla con varias rutas de suministro según la producción de las fuentes: el proveedor por defecto no cambia y las demás rutas reciben cantidades fijas según la producción de las fuentes. Sustituye las cantidades fijas puestas a mano en esas rutas.",
        italian: "Ripartisce la domanda di ogni isola con più rotte di rifornimento in base alla produzione delle fonti: il fornitore predefinito non cambia, le altre rotte ricevono quantità fisse in base alla produzione delle fonti. Sostituisce le quantità fisse impostate a mano su quelle rotte.",
        german: "Verteilt den Bedarf jeder Insel mit mehreren Liefer-Routen nach der Produktion der Quellen: Der Standardlieferant bleibt unverändert, die übrigen Routen erhalten feste Mengen nach der Produktion ihrer Quellen. Ersetzt von Hand gesetzte feste Mengen dieser Routen.",
        brazilian: "Divide a demanda de cada ilha com várias rotas de fornecimento pela produção das fontes: o fornecedor padrão não muda e as demais rotas recebem quantidades fixas conforme a produção das fontes. Substitui as quantidades fixas definidas manualmente nessas rotas.",
        russian: "Распределяет потребность каждого острова с несколькими маршрутами снабжения по производству источников: поставщик по умолчанию не меняется, остальные маршруты получают фиксированные объёмы по производству своих источников. Заменяет вручную заданные фиксированные объёмы этих маршрутов.",
        simplified_chinese: "按来源岛屿的产量分配每个拥有多条供货航线的岛屿的需求：默认供应方保持不变，其余航线按各自来源的产量获得固定数量。会替换这些航线上手动设置的固定数量。",
        traditional_chinese: "依來源島嶼的產量分配每個擁有多條供貨航線的島嶼的需求：預設供應方維持不變，其餘航線依各自來源的產量取得固定數量。會取代這些航線上手動設定的固定數量。",
        japanese: "複数の供給航路を持つ各島の需要を、供給元の生産量に応じて配分します。既定の供給元は変わらず、他の航路は供給元の生産量に応じた固定量になります。これらの航路に手動で設定した固定量は置き換えられます。",
        korean: "여러 공급 항로가 있는 각 섬의 수요를 공급원의 생산량에 따라 나눕니다. 기본 공급원은 그대로 두고, 다른 항로는 각 공급원의 생산량에 따른 고정량을 받습니다. 이 항로에 직접 설정한 고정량은 대체됩니다."
    },
    tradeColSource: {
        english: "Source",
        french: "Source",
        polish: "Źródło",
        spanish: "Origen",
        italian: "Origine",
        german: "Quelle",
        brazilian: "Origem",
        russian: "Источник",
        simplified_chinese: "来源",
        traditional_chinese: "來源",
        japanese: "供給元",
        korean: "출발지"
    },
    tradeColDestination: {
        english: "Destination",
        french: "Destination",
        polish: "Cel",
        spanish: "Destino",
        italian: "Destinazione",
        german: "Ziel",
        brazilian: "Destino",
        russian: "Назначение",
        simplified_chinese: "目的地",
        traditional_chinese: "目的地",
        japanese: "供給先",
        korean: "목적지"
    },
    tradeColAmount: {
        english: "Amount",
        french: "Quantité",
        polish: "Ilość",
        spanish: "Cantidad",
        italian: "Quantità",
        german: "Menge",
        brazilian: "Quantidade",
        russian: "Количество",
        simplified_chinese: "数量",
        traditional_chinese: "數量",
        japanese: "量",
        korean: "수량"
    },
    tradeColRoute: {
        english: "Route",
        french: "Route",
        polish: "Trasa",
        spanish: "Ruta",
        italian: "Rotta",
        german: "Route",
        brazilian: "Rota",
        russian: "Маршрут",
        simplified_chinese: "航线",
        traditional_chinese: "航線",
        japanese: "航路",
        korean: "항로"
    },
    tradeColStatus: {
        english: "Status",
        french: "Statut",
        polish: "Status",
        spanish: "Estado",
        italian: "Stato",
        german: "Status",
        brazilian: "Status",
        russian: "Статус",
        simplified_chinese: "状态",
        traditional_chinese: "狀態",
        japanese: "状態",
        korean: "상태"
    },
    tradeShowGameRoutes: {
        english: "Show matching game routes",
        french: "Afficher les routes du jeu correspondantes",
        polish: "Pokaż pasujące trasy z gry",
        spanish: "Mostrar rutas del juego coincidentes",
        italian: "Mostra le rotte di gioco corrispondenti",
        german: "Passende Spielrouten anzeigen",
        brazilian: "Mostrar rotas do jogo correspondentes",
        russian: "Показать подходящие игровые маршруты",
        simplified_chinese: "显示匹配的游戏航线",
        traditional_chinese: "顯示相符的遊戲航線",
        japanese: "該当するゲーム航路を表示",
        korean: "일치하는 게임 항로 보기"
    },
    tradeShowCalculatorRoutes: {
        english: "Show calculator routes",
        french: "Afficher les routes du calculateur",
        polish: "Pokaż trasy kalkulatora",
        spanish: "Mostrar rutas de la calculadora",
        italian: "Mostra le rotte del calcolatore",
        german: "Rechner-Routen anzeigen",
        brazilian: "Mostrar rotas da calculadora",
        russian: "Показать маршруты калькулятора",
        simplified_chinese: "显示计算器航线",
        traditional_chinese: "顯示計算器航線",
        japanese: "計算ツールの航路を表示",
        korean: "계산기 항로 보기"
    },
    tradeBackToFilter: {
        english: "Back to the previous filter",
        french: "Retour au filtre précédent",
        polish: "Wróć do poprzedniego filtra",
        spanish: "Volver al filtro anterior",
        italian: "Torna al filtro precedente",
        german: "Zurück zum vorherigen Filter",
        brazilian: "Voltar ao filtro anterior",
        russian: "Вернуться к предыдущему фильтру",
        simplified_chinese: "返回上一个筛选",
        traditional_chinese: "返回上一個篩選",
        japanese: "前のフィルターに戻る",
        korean: "이전 필터로 돌아가기"
    },
    tradeLoads: {
        english: "Loads",
        french: "Charge",
        polish: "Załadunek",
        spanish: "Carga",
        italian: "Carica",
        german: "Lädt",
        brazilian: "Carrega",
        russian: "Погрузка",
        simplified_chinese: "装货",
        traditional_chinese: "裝貨",
        japanese: "積み込み",
        korean: "적재"
    },
    tradeUnloads: {
        english: "Unloads",
        french: "Décharge",
        polish: "Wyładunek",
        spanish: "Descarga",
        italian: "Scarica",
        german: "Entlädt",
        brazilian: "Descarrega",
        russian: "Выгрузка",
        simplified_chinese: "卸货",
        traditional_chinese: "卸貨",
        japanese: "荷下ろし",
        korean: "하역"
    },
    tradeGameRouteIcon: {
        english: "Imported game trade routes",
        french: "Routes commerciales du jeu importées",
        polish: "Zaimportowane trasy handlowe z gry",
        spanish: "Rutas comerciales del juego importadas",
        italian: "Rotte commerciali di gioco importate",
        german: "Importierte Handelsrouten des Spiels",
        brazilian: "Rotas comerciais do jogo importadas",
        russian: "Импортированные торговые маршруты игры",
        simplified_chinese: "导入的游戏贸易航线",
        traditional_chinese: "匯入的遊戲貿易航線",
        japanese: "インポートしたゲームの交易航路",
        korean: "가져온 게임 무역 항로"
    },
    tradeNoGameRoutes: {
        english: "No game routes imported.",
        french: "Aucune route du jeu importée.",
        polish: "Nie zaimportowano tras z gry.",
        spanish: "No se importaron rutas del juego.",
        italian: "Nessuna rotta di gioco importata.",
        german: "Keine Spielrouten importiert.",
        brazilian: "Nenhuma rota do jogo importada.",
        russian: "Игровые маршруты не импортированы.",
        simplified_chinese: "未导入游戏航线。",
        traditional_chinese: "未匯入遊戲航線。",
        japanese: "ゲーム航路はインポートされていません。",
        korean: "가져온 게임 항로가 없습니다."
    },
    tradeImportHint: {
        english: "Import an exchange file: download button in the top bar > Import / Export exchange file > upload button.",
        french: "Importez un fichier d'échange : bouton de téléchargement dans la barre du haut > Import / Export exchange file > bouton d'envoi.",
        polish: "Zaimportuj plik wymiany: przycisk pobierania na górnym pasku > Import / Export exchange file > przycisk wczytywania.",
        spanish: "Importa un archivo de intercambio: botón de descarga de la barra superior > Import / Export exchange file > botón de subida.",
        italian: "Importa un file di scambio: pulsante di download nella barra superiore > Import / Export exchange file > pulsante di caricamento.",
        german: "Austauschdatei importieren: Download-Schaltfläche in der oberen Leiste > Import / Export exchange file > Hochladen-Schaltfläche.",
        brazilian: "Importe um arquivo de troca: botão de download na barra superior > Import / Export exchange file > botão de upload.",
        russian: "Импортируйте файл обмена: кнопка загрузки на верхней панели > Import / Export exchange file > кнопка загрузки файла.",
        simplified_chinese: "导入交换文件:顶部栏的下载按钮 > Import / Export exchange file > 上传按钮。",
        traditional_chinese: "匯入交換檔:頂部列的下載按鈕 > Import / Export exchange file > 上傳按鈕。",
        japanese: "交換ファイルをインポート:上部バーのダウンロードボタン > Import / Export exchange file > アップロードボタン。",
        korean: "교환 파일 가져오기: 상단 바의 다운로드 버튼 > Import / Export exchange file > 업로드 버튼."
    },
    exchangeFromPlanner: {
        english: "Game routes come from a savegame. Get the Anno 117 Planner (link below), click the ☰ menu > Import savegame as new plan…, then ☰ > Export exchange file…, and import that file here.",
        french: "Les routes du jeu proviennent d'une sauvegarde. Obtenez l'Anno 117 Planner (lien ci-dessous), cliquez sur le menu ☰ > Import savegame as new plan…, puis ☰ > Export exchange file…, et importez ce fichier ici.",
        polish: "Trasy z gry pochodzą z zapisu gry. Pobierz Anno 117 Planner (link poniżej), kliknij menu ☰ > Import savegame as new plan…, następnie ☰ > Export exchange file… i zaimportuj ten plik tutaj.",
        spanish: "Las rutas del juego provienen de una partida guardada. Consigue el Anno 117 Planner (enlace abajo), pulsa el menú ☰ > Import savegame as new plan…, luego ☰ > Export exchange file… e importa ese archivo aquí.",
        italian: "Le rotte di gioco provengono da un salvataggio. Scarica l'Anno 117 Planner (link sotto), clicca sul menu ☰ > Import savegame as new plan…, poi ☰ > Export exchange file… e importa quel file qui.",
        german: "Spielrouten stammen aus einem Spielstand. Hole den Anno 117 Planner (Link unten), klicke auf das Menü ☰ > Import savegame as new plan…, dann ☰ > Export exchange file… und importiere diese Datei hier.",
        brazilian: "As rotas do jogo vêm de um jogo salvo. Baixe o Anno 117 Planner (link abaixo), clique no menu ☰ > Import savegame as new plan…, depois ☰ > Export exchange file… e importe esse arquivo aqui.",
        russian: "Игровые маршруты берутся из сохранения. Скачайте Anno 117 Planner (ссылка ниже), нажмите меню ☰ > Import savegame as new plan…, затем ☰ > Export exchange file… и импортируйте этот файл сюда.",
        simplified_chinese: "游戏航线来自存档。获取 Anno 117 Planner(链接见下),点击 ☰ 菜单 > Import savegame as new plan…,再点击 ☰ > Export exchange file…,然后在此导入该文件。",
        traditional_chinese: "遊戲航線來自存檔。取得 Anno 117 Planner(連結見下),點擊 ☰ 選單 > Import savegame as new plan…,再點擊 ☰ > Export exchange file…,然後在此匯入該檔案。",
        japanese: "ゲーム航路はセーブデータから取得します。Anno 117 Planner(下のリンク)を入手し、☰ メニュー > Import savegame as new plan…、続けて ☰ > Export exchange file… をクリックし、そのファイルをここでインポートします。",
        korean: "게임 항로는 세이브 파일에서 가져옵니다. Anno 117 Planner(아래 링크)를 받아 ☰ 메뉴 > Import savegame as new plan…, 이어서 ☰ > Export exchange file…을 클릭한 뒤 그 파일을 여기서 가져오세요."
    },
    tradeOverCapacity: {
        english: "Over capacity",
        french: "Capacité dépassée",
        polish: "Przekroczona pojemność",
        spanish: "Capacidad superada",
        italian: "Capacità superata",
        german: "Kapazität überschritten",
        brazilian: "Capacidade excedida",
        russian: "Превышена вместимость",
        simplified_chinese: "超出运力",
        traditional_chinese: "超出運力",
        japanese: "輸送能力超過",
        korean: "용량 초과"
    },
    tradeSupplyAtRisk: {
        english: "Supply at risk",
        french: "Approvisionnement à risque",
        polish: "Zaopatrzenie zagrożone",
        spanish: "Suministro en riesgo",
        italian: "Rifornimento a rischio",
        german: "Versorgung gefährdet",
        brazilian: "Abastecimento em risco",
        russian: "Снабжение под угрозой",
        simplified_chinese: "供应有风险",
        traditional_chinese: "供應有風險",
        japanese: "供給に懸念",
        korean: "공급 위험"
    },
    tradeNetNote: {
        english: "The stop also loads this good, so the unloaded amount is the net of the visit and a lower bound.",
        french: "L'arrêt charge aussi cette marchandise : la quantité déchargée est le solde de la visite, donc une valeur minimale.",
        polish: "Przystanek też załadowuje ten towar, więc podana ilość to saldo wizyty i dolna granica wyładunku.",
        spanish: "La parada también carga esta mercancía: la cantidad descargada es el saldo de la visita y un valor mínimo.",
        italian: "La fermata carica anche questa merce: la quantità scaricata è il saldo della visita, quindi un valore minimo.",
        german: "Der Stopp lädt diese Ware auch: die entladene Menge ist der Saldo des Besuchs und eine Untergrenze.",
        brazilian: "A parada também carrega esta mercadoria: a quantidade descarregada é o saldo da visita e um valor mínimo.",
        russian: "Остановка также грузит этот товар: выгруженное количество — баланс захода и нижняя граница.",
        simplified_chinese: "该停靠点也会装载此商品，因此卸货量是本次到访的净值，即下限。",
        traditional_chinese: "該停靠點也會裝載此商品，因此卸貨量是本次到訪的淨值，即下限。",
        japanese: "この停泊所はこの商品も積み込むため、荷下ろし量は訪問ごとの差引量で、下限値です。",
        korean: "이 정박지는 이 상품도 적재하므로 하역량은 방문의 순증감이며 하한값입니다."
    }
};



export const options: Record<string, any> = {
    "decimalsForBuildings": {
        "name": "Show number of buildings with decimals",
        "locaText": {
            "english": "Show number of buildings with decimals",
            "french": "Afficher le nombre de bâtiments avec des décimales",
            "polish": "Pokaż liczbę budynków z dziesiątnymi",
            "spanish": "Mostrar el número de edificios con decimales",
            "italian": "Mostra il numero di edifici con decimali",
            "german": "Zeige Nachkommastellen bei der Gebäudeanzahl",
            "brazilian": "Mostrar número de edifícios com decimais",
            "russian": "Показать количество зданий с десятичными знаками",
            "simplified_chinese": "建筑数量显示为小数模式",
            "traditional_chinese": "建築數量顯示為小數模式",
            "japanese": "建物の数を小数点付きで表示",
            "korean": "건물 수를 소수점 단위로 표시"
        }
    },
    "hideNames": {
        "name": "Hide the names of products, factories, and population levels",
        "locaText": {
            "english": "Hide the names of products, factories, and population levels",
            "french": "Masquer les noms des produits, usines et niveaux de population",
            "polish": "Ukryj nazwy produktów, fabryk i poziomów populacji",
            "spanish": "Ocultar los nombres de productos, fábricas y niveles de población",
            "italian": "Nascondi i nomi di prodotti, fabbriche e livelli di popolazione",
            "german": "Verberge die Namen von Produkten, Fabriken und Bevölkerungsstufen",
            "brazilian": "Ocultar os nomes de produtos, fábricas e níveis de população",
            "russian": "Скрыть названия товаров, фабрик и уровней населения",
            "simplified_chinese": "隐藏产品、工厂和人口等级的名称",
            "traditional_chinese": "隱藏產品、工廠和人口等級的名稱",
            "japanese": "製品、工場、人口レベルの名前を非表示",
            "korean": "제품, 건물명 및 인구 이름 숨기기"
        }
    },
    /*
    "hideProductionBoost": {
        "name": "Hide the input fields for productivity",
        "locaText": {
            "english": "Hide the input fields for producivity",
            "french": "Masquer les champs de saisie pour la productivité",
            "polish": "Ukryj pola wejściowe dla produktywności",
            "spanish": "Ocultar los campos de entrada para la productividad",
            "italian": "Nascondi i campi di input per la produttività",
            "german": "Verberge das Eingabefelder für Produktivität",
            "brazilian": "Ocultar os campos de entrada para produtividade",
            "russian": "Скрыть поля ввода для производительности",
            "simplified_chinese": "隐藏生产力输入字段",
            "traditional_chinese": "隱藏生產力輸入字段",
            "japanese": "生産性の入力フィールドを非表示",
            "korean": "생산성 입력 필드 숨기기"
        }
    },
    */
    "showAllProducts": {
        "name": "Show all products available in the region",
        "locaText": {
            "english": "Show all products available in the region",
            "french": "Afficher tous les produits disponibles dans la région",
            "polish": "Pokaż wszystkie produkty dostępne w regionie",
            "spanish": "Mostrar todos los productos disponibles en la región",
            "italian": "Mostra tutti i prodotti disponibili nella regione",
            "german": "Zeige alle in der Region verfügbaren Produkte",
            "brazilian": "Mostrar todos os produtos disponíveis na região",
            "russian": "Показать все продукты, доступные в регионе",
            "simplified_chinese": "显示该地区所有可用的产品",
            "traditional_chinese": "顯示該地區所有可用的產品",
            "japanese": "地域で利用可能なすべての製品を表示",
            "korean": "지역에서 사용 가능한 모든 제품 표시"
        }
    },
    "aggregateAllIslands": {
        "name": "Show a combined summary in the “Global - All Islands” view",
        "locaText": {
            "english": "Show a combined summary in the “Global - All Islands” view",
            "french": "Afficher un récapitulatif global dans la vue « Global - Toutes les îles »",
            "polish": "Pokaż zbiorcze podsumowanie w widoku „Globalny - Wszystkie wyspy”",
            "spanish": "Mostrar un resumen conjunto en la vista «Global - Todas las islas»",
            "italian": "Mostra un riepilogo complessivo nella vista «Globale - Tutte le isole»",
            "german": "Gesamtübersicht in der Ansicht „Global - Alle Inseln“ anzeigen",
            "brazilian": "Mostrar um resumo consolidado na visão “Global - Todas as ilhas”",
            "russian": "Показывать сводку по всем островам в представлении «Глобально - Все острова»",
            "simplified_chinese": "在“全局 - 所有岛屿”视图中显示汇总概览",
            "traditional_chinese": "在「全域 - 所有島嶼」檢視中顯示彙總概覽",
            "japanese": "「グローバル - すべての島」ビューで全体の集計を表示",
            "korean": "“글로벌 - 모든 섬” 보기에서 전체 요약 표시"
        }
    },
    "missingBuildingsHighlight": {
        "name": "Highlight missing buildings",
        "locaText": {
            "english": "Highlight missing buildings",
            "french": "Mettre en évidence les bâtiments manquants",
            "polish": "Podświetl brakujące budynki",
            "spanish": "Resaltar edificios faltantes",
            "italian": "Evidenzia edifici mancanti",
            "german": "Fehlende Gebäude hervorheben",
            "brazilian": "Destacar edifícios faltantes",
            "russian": "Выделить недостающие здания",
            "simplified_chinese": "高亮缺失的建筑",
            "traditional_chinese": "高亮缺失的建築",
            "japanese": "不足している建物を強調表示",
            "korean": "부족한 건물 강조"
        }
    },

    // "needUnlockConditions": {
    //     "name": "Consider unlock conditions for needs",
    //     "locaText": {
    //         "english": "Consider unlock conditions for needs",
    //         "german": "Freischaltbedingungen der Bedürfnisse berücksichtigen",
    //     }
    // },
};

