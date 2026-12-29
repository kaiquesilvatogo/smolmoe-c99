# RFCs da Internet

Este guia reúne resumos autorais em português de documentos da série Request for Comments, incluindo padrões do IETF e textos históricos que antecedem a criação do grupo. Cada verbete aponta para o texto integral em inglês publicado pelo RFC Editor. Consulte também as atualizações e erratas em https://www.rfc-editor.org/info/ seguido do identificador, por exemplo [rfc8446](https://www.rfc-editor.org/info/rfc8446).

No modo Manual, digite `índice`, uma sigla como `QUIC`, uma pergunta como `Como funciona HTTP/3?` ou um número como `RFC 9000`. Para comparar duas tecnologias, consulte uma por vez. Com os originais instalados, abra o arquivo correspondente em `manuais/rfc/`, por exemplo `rfc9000.txt`.

## Endereçamento e transporte

### RFC 1918 — IPv4 privado
<!-- IP privado | IPv4 privado | redes privadas | endereço privado -->
Uma rede interna pode reutilizar os blocos 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. No segundo bloco, o segundo octeto vai de 16 a 31. Assim, 172.20.1.5 está dentro e 172.32.1.5 fica fora. Ao unir duas redes por VPN, confira se elas escolheram a mesma faixa. Veja a seção 3.

[Original](https://www.rfc-editor.org/rfc/rfc1918.txt)

### RFC 2131 — DHCPv4
<!-- DHCP | DHCPv4 | DORA -->
Um cliente sem configuração envia DHCPDISCOVER. Pode receber várias propostas DHCPOFFER, escolhe uma com DHCPREQUEST e recebe a confirmação DHCPACK. A concessão tem prazo. Se uma máquina perde acesso periodicamente, compare o horário da falha com a renovação da concessão. Veja as seções 3.1 e 4.4.5.

[Original](https://www.rfc-editor.org/rfc/rfc2131.txt)

### RFC 8200 — IPv6
<!-- IPv6 | protocolo IPv6 | cabeçalho IPv6 -->
O cabeçalho básico tem 40 bytes e endereços de 128 bits. Next Header indica o que vem depois, como uma extensão ou TCP. Cada roteador reduz o Hop Limit. Se o pacote for grande demais para o próximo enlace, o roteador informa Packet Too Big e a origem pode ajustar o tamanho. A fragmentação cabe à origem. Veja as seções 3, 4.5 e 5.

[Original](https://www.rfc-editor.org/rfc/rfc8200.txt)

### RFC 4861 — Descoberta de vizinhos
<!-- NDP | neighbor discovery | descoberta de vizinhos | router advertisement -->
No IPv6, uma máquina aprende prefixos e roteadores por Router Advertisement. Para descobrir o endereço de enlace de um vizinho, envia Neighbor Solicitation e recebe Neighbor Advertisement. Se a rede local funciona e falta rota padrão, verifique os anúncios e o tempo de vida do roteador. Veja as seções 6 e 7.

[Original](https://www.rfc-editor.org/rfc/rfc4861.txt)

### RFC 9293 — TCP
<!-- TCP | handshake TCP | three way handshake | protocolo TCP -->
O TCP entrega uma sequência ordenada de bytes. Na abertura típica, os participantes trocam SYN, SYN+ACK e ACK. O receptor confirma o próximo byte esperado. Duas escritas podem chegar em uma única leitura ou em várias, então a aplicação precisa delimitar as mensagens, por exemplo com um campo de tamanho. Veja as seções 3.5 e 3.7.

[Original](https://www.rfc-editor.org/rfc/rfc9293.txt)

### RFC 768 — UDP
<!-- UDP | datagrama UDP | protocolo UDP -->
Cada datagrama mantém o limite da mensagem. O cabeçalho de oito bytes traz portas de origem e destino, comprimento e soma de verificação. A aplicação precisa lidar com perda, repetição e reordenação. Por exemplo, uma consulta pode usar um identificador para reconhecer a resposta e um prazo para decidir se tenta novamente.

[Original](https://www.rfc-editor.org/rfc/rfc768.txt)

### RFC 9000 — QUIC
<!-- QUIC | protocolo QUIC | conexão QUIC -->
O QUIC transporta vários fluxos confiáveis sobre UDP e integra a negociação de segurança com TLS. A entrega é ordenada dentro de cada fluxo. Perder bytes de um fluxo pode atrasá-lo enquanto outro progride. Identificadores de conexão permitem manter a sessão em certas mudanças de endereço, como ao trocar Wi-Fi por rede móvel. Veja as seções 2, 5 e 9.

[Original](https://www.rfc-editor.org/rfc/rfc9000.txt)

## Resolução de nomes

### RFC 1034 — DNS
<!-- DNS | resolução de nomes | servidor DNS | domínio DNS -->
Um resolvedor procura registros de um nome. Se faltar a resposta no cache, ele pode seguir delegações da raiz ao domínio de topo e depois ao servidor autoritativo. O TTL limita o tempo de reutilização. Após uma mudança, dois clientes podem ver valores diferentes até que expirem as respostas antigas. Veja as seções 4.3 e 5.

[Original](https://www.rfc-editor.org/rfc/rfc1034.txt)

### RFC 1035 — Registros e mensagens DNS
<!-- registros DNS | registro A | CNAME | registro MX | TTL DNS | NXDOMAIN -->
Uma resposta DNS pode trazer respostas diretas, servidores de autoridade e dados adicionais. A aponta para IPv4, CNAME indica outro nome e MX identifica um servidor de correio. Entre registros MX, o menor número de preferência vem primeiro. NXDOMAIN indica nome inexistente. Uma resposta sem o tipo solicitado pode ter código de sucesso. Veja as seções 3.3 e 4.1.

[Original](https://www.rfc-editor.org/rfc/rfc1035.txt)

### RFC 4033 — DNSSEC
<!-- DNSSEC | validação DNSSEC -->
O resolvedor validador parte de uma âncora de confiança e verifica assinaturas dos conjuntos de registros. Um registro DS no domínio pai ajuda a ligar a delegação às chaves do filho. Uma assinatura vencida pode invalidar uma resposta legítima. Confira também o relógio do validador. As consultas continuam visíveis na ausência de transporte cifrado. Veja as seções 3 e 5.

[Original](https://www.rfc-editor.org/rfc/rfc4033.txt)

### RFC 7858 — DNS sobre TLS
<!-- DoT | DNS over TLS | DNS sobre TLS -->
O cliente abre uma conexão TCP, geralmente na porta 853, negocia TLS com o resolvedor e troca mensagens DNS com prefixo de tamanho. A conexão pode servir a várias consultas. Para verificar se o serviço está disponível, diferencie falha ao conectar, falha de negociação TLS e erro na própria resposta DNS. Veja a seção 3.

[Original](https://www.rfc-editor.org/rfc/rfc7858.txt)

### RFC 8484 — DNS sobre HTTPS
<!-- DoH | DNS over HTTPS | DNS sobre HTTPS -->
O cliente envia uma mensagem DNS a um resolvedor por HTTPS usando GET ou POST. Em POST, o corpo pode conter os bytes DNS com o tipo application/dns-message. Um HTTP 200 pode transportar uma resposta DNS com erro. Ao diagnosticar um nome inexistente, verifique também o código dentro da mensagem. Veja as seções 4 e 5.

[Original](https://www.rfc-editor.org/rfc/rfc8484.txt)

## Web e APIs

### RFC 9110 — Semântica HTTP
<!-- HTTP | HTTPS | semântica HTTP | métodos HTTP | status HTTP | idempotência | HTTP 404 -->
O método indica a intenção da requisição e o status informa o resultado. GET pede uma representação, PUT define o estado desejado no destino e DELETE pede a remoção da associação com o recurso. PUT e DELETE são idempotentes. Repetir um DELETE pode retornar 404 depois de um primeiro sucesso e ainda ter o mesmo efeito pretendido. Veja as seções 9 e 15.

[Original](https://www.rfc-editor.org/rfc/rfc9110.txt)

### RFC 9111 — Cache HTTP
<!-- cache HTTP | HTTP cache | cache control | ETag | HTTP 304 -->
Uma resposta com Cache-Control: max-age=60 pode ser reutilizada enquanto estiver fresca e as demais condições permitirem. Depois, o cliente pode enviar o ETag em If-None-Match. Um 304 permite reaproveitar o corpo armazenado. A diretiva no-cache exige validação antes de reutilizar e no-store proíbe armazenar a resposta. Veja as seções 4 e 5.2.

[Original](https://www.rfc-editor.org/rfc/rfc9111.txt)

### RFC 1945 — HTTP/1.0
<!-- HTTP/1.0 | HTTP1.0 -->
A requisição completa começa com método, URI e versão. A resposta completa começa com versão, código de status e frase explicativa. Após os cabeçalhos, uma linha vazia marca o início do corpo, quando houver. Uma requisição com corpo precisa incluir Content-Length. Em uma resposta com corpo, se esse campo estiver ausente, o fechamento da conexão pelo servidor delimita o fim. Veja as seções 4 a 6 e 7.2.2.

[Original](https://www.rfc-editor.org/rfc/rfc1945.txt)

### RFC 9112 — HTTP/1.1
<!-- HTTP/1.1 | HTTP1.1 | chunked -->
A mensagem começa com a linha de requisição ou de status, seguida de cabeçalhos e uma linha vazia. Quando há corpo, a delimitação pode usar Content-Length em bytes ou a codificação chunked. Nesta, um bloco de tamanho zero marca o fim dos dados e pode haver campos finais. A delimitação correta permite reutilizar a conexão. Veja as seções 6 e 7.

[Original](https://www.rfc-editor.org/rfc/rfc9112.txt)

### RFC 9113 — HTTP/2
<!-- HTTP/2 | HTTP2 | H2 -->
O HTTP/2 divide cada troca em quadros identificados por fluxo. Quadros de várias respostas podem se alternar na mesma conexão TCP. HEADERS transporta campos e DATA leva conteúdo. Como o TCP entrega bytes em ordem, a perda de um segmento pode atrasar a entrega de quadros de vários fluxos. Veja as seções 4 a 6.

[Original](https://www.rfc-editor.org/rfc/rfc9113.txt)

### RFC 9114 — HTTP/3
<!-- HTTP/3 | HTTP3 | H3 -->
O HTTP/3 usa QUIC. Cada troca de requisição e resposta usa um fluxo bidirecional próprio. Se faltar um trecho de uma imagem, outra resposta pode avançar em outro fluxo. Em uma rede que bloqueia UDP, o navegador pode recorrer a uma versão de HTTP sobre TCP. Confira a versão negociada antes de comparar latências. Veja as seções 3 e 4.

[Original](https://www.rfc-editor.org/rfc/rfc9114.txt)

### RFC 6455 — WebSocket
<!-- WebSocket | WebSockets | WSS -->
Na abertura clássica sobre HTTP/1.1, o cliente pede Upgrade para websocket e o servidor confirma com 101. Depois disso, os dois lados podem enviar mensagens de texto ou binárias. Uma mensagem pode ocupar vários quadros. Ping e Pong ajudam a verificar a conexão. Para um chat, trate a mensagem completa antes de interpretar o texto. Veja as seções 4 e 5.

[Original](https://www.rfc-editor.org/rfc/rfc6455.txt)

### RFC 9457 — Erros de APIs HTTP
<!-- problem details | erros HTTP | application/problem+json | erros de API -->
Uma API pode detalhar erros com o tipo application/problem+json. O campo type identifica a classe de problema, title resume essa classe, detail explica o caso e instance identifica a ocorrência. Por exemplo, para saldo insuficiente, o cliente decide pelo type e apresenta o detalhe ao usuário. Evite depender do idioma da mensagem. Veja a seção 3.

[Original](https://www.rfc-editor.org/rfc/rfc9457.txt)

## Segurança e autorização

### RFC 8446 — TLS 1.3
<!-- TLS | TLS 1.3 | TLS1.3 | handshake TLS -->
O cliente envia ClientHello com as opções suportadas. O servidor seleciona parâmetros em ServerHello. Na autenticação por certificado, o servidor apresenta sua cadeia e demonstra que possui a chave correspondente. As mensagens Finished confirmam a negociação. Os dados antecipados de 0-RTT podem ser repetidos, por isso uma operação como efetivar um pagamento exige cuidado adicional. Veja as seções 4 e 8.

[Original](https://www.rfc-editor.org/rfc/rfc8446.txt)

### RFC 8555 — ACME
<!-- ACME | protocolo ACME | renovação de certificados | DNS-01 | HTTP-01 -->
O cliente solicita um certificado para certos nomes e comprova controle sobre eles. Em DNS-01, publica um registro TXT sob _acme-challenge. Em HTTP-01, disponibiliza a resposta em um caminho específico do servidor web. Depois da validação, finaliza o pedido com a solicitação de assinatura e obtém o certificado. Veja as seções 7 e 8.

[Original](https://www.rfc-editor.org/rfc/rfc8555.txt)

### RFC 4251 — SSH
<!-- SSH | secure shell | protocolo SSH -->
O SSH separa três funções. O transporte protege o canal e autentica o servidor. A autenticação do usuário identifica quem entra. A camada de conexão permite abrir vários canais na mesma sessão. Um aviso de chave de host alterada ocorre em uma etapa diferente de uma recusa da chave do usuário. Confira a identidade do servidor por um canal confiável. Veja a seção 1.

[Original](https://www.rfc-editor.org/rfc/rfc4251.txt)

### RFC 6749 — OAuth 2.0
<!-- OAuth | OAuth 2.0 | OAuth2 | OAuth2.0 | authorization code -->
Uma aplicação pode obter permissão limitada para acessar um recurso. No fluxo de código de autorização, o usuário autoriza o acesso no servidor de autorização, que devolve um código ao cliente. O cliente troca o código por um token de acesso e o apresenta à API. O escopo limita a permissão, por exemplo a leitura de uma agenda. Veja a seção 4.1 e as recomendações da RFC 9700.

[Original](https://www.rfc-editor.org/rfc/rfc6749.txt)

### RFC 9700 — Segurança do OAuth
<!-- segurança OAuth | OAuth seguro | PKCE | OAuth PKCE -->
O PKCE vincula o início da autorização à troca do código. O cliente cria um verificador exclusivo e envia um desafio derivado dele. Na troca do código, apresenta o verificador para conferência. Clientes públicos devem usar PKCE. Prefira S256 e cadastre os endereços de retorno com correspondência exata, observando a exceção de porta de loopback em aplicativos nativos. Veja a seção 2.1.

[Original](https://www.rfc-editor.org/rfc/rfc9700.txt)

### RFC 7519 — JWT
<!-- JWT | JSON Web Token | token JWT -->
Um JWT reúne declarações em JSON. O emissor aparece em iss, o destinatário em aud e o vencimento em exp, quando presentes. Em um token assinado, o conteúdo pode ser lido mesmo sem a chave. Antes de confiar nos dados, valide a proteção do token e confira emissor, destinatário e prazo conforme o perfil da aplicação. Veja as seções 4 e 7.2.

[Original](https://www.rfc-editor.org/rfc/rfc7519.txt)

## Formatos de dados e IoT

### RFC 8259 — JSON
<!-- JSON | formato JSON -->
Um valor JSON pode ser objeto, lista, número, texto, true, false ou null. No objeto {"ativo":true,"portas":[80,443]}, ativo é booleano e portas é uma lista de números. Use aspas duplas nas chaves e evite nomes duplicados, pois leitores podem escolher valores diferentes. Para intercâmbio entre sistemas abertos, use UTF-8. Veja as seções 3 a 8.

[Original](https://www.rfc-editor.org/rfc/rfc8259.txt)

### RFC 3339 — Datas e horas
<!-- data RFC3339 | data ISO | timestamp | fuso horário | datas na internet -->
Em 2026-12-27T15:30:00-03:00, o horário local está três horas atrás do UTC. O mesmo instante em UTC é 2026-12-27T18:30:00Z. A letra T separa data e hora, e Z indica UTC. Para ordenar registros de servidores com deslocamentos diferentes, converta antes para a mesma referência. Veja a seção 5.6.

[Original](https://www.rfc-editor.org/rfc/rfc3339.txt)

### RFC 9562 — UUID
<!-- UUID | UUIDv4 | UUIDv7 | UUID v7 | GUID -->
Um UUID tem 128 bits. A versão 4 usa bits aleatórios, exceto pelos campos de versão e variante. A versão 7 começa com o tempo Unix em milissegundos, o que ajuda a agrupar inserções por tempo em índices. Dois valores do mesmo milissegundo podem sair em ordem diferente da criação. Veja as seções 5.4, 5.7 e 6.2.

[Original](https://www.rfc-editor.org/rfc/rfc9562.txt)

### RFC 8949 — CBOR
<!-- CBOR | concise binary object representation -->
O CBOR representa dados em bytes. Aceita inteiros, texto, sequências de bytes, listas e mapas, entre outros tipos. O inteiro 10 cabe em um byte hexadecimal 0A. O texto “10” usa 62 31 30. Ao trocar dados de sensores, combine previamente o tipo de cada campo para o receptor distinguir texto de quantidade. Veja as seções 3 e 4.

[Original](https://www.rfc-editor.org/rfc/rfc8949.txt)

### RFC 7252 — CoAP
<!-- CoAP | protocolo CoAP | IoT -->
O CoAP permite acessar recursos em dispositivos com pouca memória ou energia. Um sensor pode responder a GET /temperatura com o código 2.05 Content. No transporte UDP, uma mensagem confirmável pede confirmação. O Message ID ajuda a detectar duplicatas e o Token associa a resposta à requisição, inclusive quando a resposta chega depois. Veja as seções 4 e 5.

[Original](https://www.rfc-editor.org/rfc/rfc7252.txt)

## Correio eletrônico

### RFC 5321 — SMTP
<!-- SMTP | protocolo SMTP | envio de email -->
O SMTP transfere mensagens entre sistemas. Depois de EHLO, MAIL FROM identifica o remetente do envelope, RCPT TO seleciona cada destinatário e DATA inicia o conteúdo. O envelope pode diferir dos cabeçalhos visíveis. Uma resposta 4xx indica falha temporária e uma 5xx indica falha permanente para aquele pedido. Veja as seções 3 e 4.

[Original](https://www.rfc-editor.org/rfc/rfc5321.txt)

### RFC 9051 — IMAP4rev2
<!-- IMAP | IMAP4 | IMAP4rev2 | sincronização de email -->
O IMAP permite consultar caixas de correio no servidor e sincronizar mensagens e marcas de leitura entre dispositivos. Os números de sequência podem mudar após uma exclusão. Para reencontrar uma mensagem entre sessões, guarde a caixa, o UIDVALIDITY e o UID. Se UIDVALIDITY mudar, reavalie as associações locais. Veja a seção 2.3.1.

[Original](https://www.rfc-editor.org/rfc/rfc9051.txt)
