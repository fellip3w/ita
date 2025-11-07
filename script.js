document.addEventListener('DOMContentLoaded', () => {

    const inputCodigo = document.getElementById('input-codigo');
    const inputDescricao = document.getElementById('input-descricao');
    const btnImprimir = document.getElementById('btn-imprimir');
    const toggleDupla = document.getElementById('toggle-dupla'); // Pega o interruptor
    const areaImpressao = document.getElementById('area-impressao-oculta'); // Pega a área de impressão

    function imprimir() {
        const codigo = inputCodigo.value;
        const descricao = inputDescricao.value;

        if (!codigo || !descricao) {
            alert('Por favor, preencha o código e a descrição antes de imprimir.');
            return;
        }

        // Limpa a área de impressão antes de adicionar o novo conteúdo
        areaImpressao.innerHTML = '';
        
        // Verifica se o modo duplo está ativado
        if (toggleDupla.checked) {
            // MODO DUPLO
            const barcodeIdLeft = `barcode-${Date.now()}-L`;
            const barcodeIdRight = `barcode-${Date.now()}-R`;

            // HTML para uma metade da etiqueta
            const ladoHTML = (barcodeId) => `
                <div class="lado-etiqueta">
                    <div class="etiqueta-codigo">${codigo.toUpperCase()}</div>
                    <div class="etiqueta-descricao">${descricao}</div>
                    <div class="etiqueta-barcode-container">
                        <svg id="${barcodeId}" class="etiqueta-barcode"></svg>
                    </div>
                </div>`;
            
            // Cria a div principal e injeta as duas metades
            const etiquetaDiv = document.createElement('div');
            etiquetaDiv.className = 'etiqueta-print tipo-dupla';
            etiquetaDiv.innerHTML = ladoHTML(barcodeIdLeft) + ladoHTML(barcodeIdRight);
            areaImpressao.appendChild(etiquetaDiv);

            // Gera os dois códigos de barras
            try {
                const barcodeOptions = { format: "CODE39", width: 1.2, height: 30, displayValue: false, margin: 0 };
                JsBarcode(`#${barcodeIdLeft}`, codigo, barcodeOptions);
                JsBarcode(`#${barcodeIdRight}`, codigo, barcodeOptions);
            } catch (e) {
                alert("Código inválido para gerar código de barras.");
                console.error(e);
                return;
            }

        } else {
            // MODO SIMPLES
            const barcodeId = `barcode-${Date.now()}`;
            
            const etiquetaDiv = document.createElement('div');
            etiquetaDiv.className = 'etiqueta-print tipo-simples';
            etiquetaDiv.innerHTML = `
                <div class="etiqueta-header">
                    <div class="etiqueta-codigo">${codigo.toUpperCase()}</div>
                    <svg id="${barcodeId}" class="etiqueta-barcode"></svg>
                </div>
                <div class="etiqueta-descricao">${descricao}</div>`;
            areaImpressao.appendChild(etiquetaDiv);
            
            // Gera o código de barras único
            try {
                JsBarcode(`#${barcodeId}`, codigo, { format: "CODE39", width: 1.2, height: 30, displayValue: false, margin: 0 });
            } catch (e) {
                alert("Código inválido para gerar código de barras.");
                console.error(e);
                return;
            }
        }

        // Aguarda um instante para o barcode renderizar antes de imprimir
        setTimeout(() => {
            window.print();
        }, 100);
    }

    btnImprimir.addEventListener('click', imprimir);
    inputCodigo.addEventListener('keypress', (e) => { if (e.key === 'Enter') inputDescricao.focus(); });
    inputDescricao.addEventListener('keypress', (e) => { if (e.key === 'Enter') imprimir(); });
});