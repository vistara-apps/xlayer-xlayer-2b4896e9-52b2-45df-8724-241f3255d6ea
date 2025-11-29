'use client';

export function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 py-12">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F2F</span>
              </div>
              <span className="text-white font-bold text-xl">Farm2Fork</span>
            </div>
            <p className="text-gray-400 text-sm">
              Transparent meat traceability on X Layer blockchain
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Marketplace</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Bulk Pools</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">For Farmers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Documentation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">X Layer Docs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Network</h4>
            <div className="space-y-2 text-sm">
              <div className="text-gray-400">Chain ID: <span className="text-white">196</span></div>
              <div className="text-gray-400">Gas Token: <span className="text-white">OKB</span></div>
              <a 
                href="https://www.okx.com/explorer/xlayer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400 block"
              >
                Block Explorer ↗
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
          <p>© 2024 Farm2Fork X Layer. Built on X Layer with low gas fees and fast finality.</p>
        </div>
      </div>
    </footer>
  );
}
