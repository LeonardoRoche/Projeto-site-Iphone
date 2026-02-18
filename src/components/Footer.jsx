function Footer() {
  const sections = [
    {
      title: "Apple Store",
      links: [
        "Iphone 17 Pro",
        "Iphone 17 Pro Max",
        "Comprar modelos",
        "Acessórios",
      ],
    },
    {
      title: "Especificações",
      links: ["Características técnicas", "Câmera", "Bateria", "display"],
    },
    {
      title: "Suporte",
      links: ["Suporte ao Iphone", "Applecare +", "IOS 19", "Contato"],
    },
    {
      title: "Apple",
      links: ["Sobre a Apple", "Newsroom", "Privadcidade", "Carreiras"],
    },
  ];

  const buttonLinks = [
    { label: "Política de Privacidade", href: "#" },
    { label: "Termos de Uso", href: "#" },
    { label: "Vendas", href: "#" },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-800 ">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {sections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {section.links.map((link, linkIndex) => (
                  <li
                    className="hover:text-white cursor-pointer"
                    key={linkIndex}
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-md text-gray-300">
              © 2026 Apple Inc. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              {buttonLinks.map((link, index) => (
                <a key={index} href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
