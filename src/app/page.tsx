'use client';

import { useState, useEffect, useRef } from 'react';

type DotType = 'square' | 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'extra-rounded';
type CornerSquareType = 'square' | 'rounded' | 'extra-rounded' | 'dot';
type CornerDotType = 'square' | 'rounded' | 'dot';
type DownloadFormat = 'png' | 'svg' | 'jpeg' | 'webp';

export default function Home() {
  const [url, setUrl] = useState('');
  const [qrCode, setQrCode] = useState<any>(null);
  const [previewQrCode, setPreviewQrCode] = useState<any>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [downloadFormat, setDownloadFormat] = useState<DownloadFormat>('png');
  const [qrOptions, setQrOptions] = useState({
    width: 300,
    height: 300,
    type: 'svg' as const,
    data: '',
    image: '',
    margin: 0,
    dotsOptions: {
      color: '#000000',
      type: 'square' as DotType,
    },
    backgroundOptions: {
      color: '#FFFFFF',
    },
    cornersSquareOptions: {
      type: 'square' as CornerSquareType,
    },
    cornersDotOptions: {
      type: 'square' as CornerDotType,
    },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: 0.25,
      margin: 10,
    },
  });

  const qrRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamic import to avoid SSR issues
    if (typeof window !== 'undefined') {
      import('qr-code-styling').then((QRCodeStylingModule) => {
        const QRCodeStyling = QRCodeStylingModule.default;
        const qr = new QRCodeStyling({
          ...qrOptions,
          data: url || 'https://example.com',
        });
        setQrCode(qr);
      });
    }
  }, []);

  useEffect(() => {
    if (qrCode && qrRef.current) {
      qrRef.current.innerHTML = '';
      qrCode.append(qrRef.current);
    }
  }, [qrCode]);

  const handleGenerate = () => {
    if (qrCode && url) {
      qrCode.update({
        ...qrOptions,
        data: url,
      });
      setQrOptions({
        ...qrOptions,
        data: url,
      });
    }
  };

  const handleBeautify = () => {
    setShowDialog(true);
  };

  const handleApplyChanges = () => {
    if (qrCode) {
      qrCode.update({
        ...qrOptions,
        data: url || qrOptions.data || 'https://example.com',
      });
    }
    setShowDialog(false);
  };

  const handleDownload = async () => {
    if (qrCode) {
      await qrCode.download({ name: 'qr-code', extension: downloadFormat });
    }
  };

  const handlePreviewDownload = async () => {
    if (previewQrCode) {
      await previewQrCode.download({ name: 'qr-code', extension: downloadFormat });
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setQrOptions({
          ...qrOptions,
          image: event.target?.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setQrOptions({
      ...qrOptions,
      image: '',
    });
  };

  // Create/Update preview when dialog opens or options change
  useEffect(() => {
    if (showDialog && typeof window !== 'undefined' && previewRef.current) {
      import('qr-code-styling').then((QRCodeStylingModule) => {
        const QRCodeStyling = QRCodeStylingModule.default;
        const previewQr = new QRCodeStyling({
          ...qrOptions,
          data: url || qrOptions.data || 'https://example.com',
        });
        setPreviewQrCode(previewQr);
        
        // Clear and render
        if (previewRef.current) {
          previewRef.current.innerHTML = '';
          previewQr.append(previewRef.current);
        }
      });
    }
  }, [qrOptions, showDialog, url]);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-gray-200">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-800 px-6 sm:px-10 lg:px-20 py-4">
        <div className="flex items-center gap-3 text-primary">
          <span className="material-symbols-outlined text-3xl">qr_code_2</span>
          <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">QR Gen</h2>
        </div>
      </header>
      
      <main className="flex-grow">
        <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4 text-left">
                <h1 className="text-[#111418] dark:text-white text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-[-0.033em]">
                  Instant, Beautiful QR Codes
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg font-normal leading-normal max-w-xl">
                  Create and customize high-quality QR codes for your websites, products, and campaigns in seconds.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="url-input">
                  Your URL
                </label>
                <div className="flex flex-col sm:flex-row items-stretch gap-3">
                  <div className="relative flex-grow">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      link
                    </span>
                    <input
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-white dark:bg-background-dark h-14 placeholder:text-gray-400 dark:placeholder:text-gray-500 pl-12 pr-4 text-base font-normal leading-normal"
                      id="url-input"
                      placeholder="https://example.com"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                    />
                  </div>
                  <button
                    onClick={handleGenerate}
                    className="flex min-w-[84px] max-w-[480px] flex-shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
                  >
                    <span className="truncate">Generate</span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center gap-6 p-6 bg-background-light dark:bg-background-dark rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="flex items-center justify-center w-full max-w-[300px] aspect-square bg-white dark:bg-gray-900/50 rounded-lg overflow-hidden">
                <div ref={qrRef} className="w-full h-full flex items-center justify-center" />
              </div>
              <div className="flex w-full justify-center gap-4">
                <button
                  onClick={handleDownload}
                  className="flex flex-1 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
                >
                  <span className="material-symbols-outlined">download</span>
                  <span className="truncate">Download</span>
                </button>
                <button
                  onClick={handleBeautify}
                  className="flex flex-1 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-12 px-5 bg-gray-200 dark:bg-gray-700 text-[#111418] dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  <span className="material-symbols-outlined">auto_fix_high</span>
                  <span className="truncate">Beautify</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-20 bg-white dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-12">
            <div className="flex flex-col gap-4 max-w-3xl">
              <h2 className="text-[#111418] dark:text-white tracking-tight text-4xl sm:text-5xl font-black leading-tight">
                Packed with powerful features
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg font-normal leading-normal">
                Our tool is designed for simplicity and power, giving you full control over your QR codes.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              <div className="flex flex-col gap-4">
                <span className="material-symbols-outlined text-3xl text-primary">palette</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-[#111418] dark:text-white">Custom Styles</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Change colors, add your logo, and modify shapes to match your brand identity instantly.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <span className="material-symbols-outlined text-3xl text-primary">ios_share</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-[#111418] dark:text-white">High-Resolution Export</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Download your QR codes in high-quality PNG and SVG formats, perfect for print and digital use.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <span className="material-symbols-outlined text-3xl text-primary">edit_square</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-[#111418] dark:text-white">Dynamic Codes</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Update the destination URL of your QR code anytime without reprinting it.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <span className="material-symbols-outlined text-3xl text-primary">monitoring</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-[#111418] dark:text-white">Scan Analytics</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Track how many people are scanning your QR codes, where, and when.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <span className="material-symbols-outlined text-3xl text-primary">group</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-[#111418] dark:text-white">Bulk Creation</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Generate multiple QR codes at once by uploading a simple CSV file.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <span className="material-symbols-outlined text-3xl text-primary">api</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-[#111418] dark:text-white">API Access</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Integrate QR code generation into your own applications with our powerful API.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-20">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
            <div className="flex flex-col gap-4 text-center max-w-3xl">
              <h2 className="text-[#111418] dark:text-white tracking-tight text-4xl sm:text-5xl font-black leading-tight">
                Loved by creators and businesses
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg font-normal leading-normal">
                Don't just take our word for it. Here's what our users are saying.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="flex flex-col gap-6 p-6 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900/50">
                <p className="text-gray-700 dark:text-gray-300">
                  "QR Gen has been a game-changer for our marketing campaigns. The customization options are fantastic, and the high-resolution downloads are perfect for our print materials."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-300" />
                  <div className="flex flex-col">
                    <p className="font-bold text-[#111418] dark:text-white">Sarah L.</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Marketing Manager</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-6 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900/50">
                <p className="text-gray-700 dark:text-gray-300">
                  "As a small business owner, I need tools that are fast and easy to use. QR Gen is exactly that. I created QR codes for my restaurant's menus in minutes!"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-300" />
                  <div className="flex flex-col">
                    <p className="font-bold text-[#111418] dark:text-white">Michael B.</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Restaurant Owner</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-6 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900/50">
                <p className="text-gray-700 dark:text-gray-300">
                  "The best QR code generator out there. Simple, no sign-up required, and has all the features I need. The 'Beautify' option is a really nice touch."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-300" />
                  <div className="flex flex-col">
                    <p className="font-bold text-[#111418] dark:text-white">Emily R.</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Freelance Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-20 bg-white dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-3xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col gap-4 text-center">
              <h2 className="text-[#111418] dark:text-white tracking-tight text-4xl sm:text-5xl font-black leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg font-normal leading-normal">
                Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
              </p>
            </div>
            <div className="flex flex-col divide-y divide-gray-200 dark:divide-gray-800">
              <div className="py-6">
                <h3 className="font-bold text-lg text-[#111418] dark:text-white">Is QR Gen free to use?</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Yes, our basic QR code generation and customization is completely free and does not require an account. We offer premium features for users who need advanced capabilities like analytics and dynamic codes.
                </p>
              </div>
              <div className="py-6">
                <h3 className="font-bold text-lg text-[#111418] dark:text-white">Can I use my logo in the QR code?</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Absolutely! The 'Beautify' feature allows you to upload your logo, change the colors, and select different patterns to make the QR code uniquely yours.
                </p>
              </div>
              <div className="py-6">
                <h3 className="font-bold text-lg text-[#111418] dark:text-white">Do the generated QR codes expire?</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  No, static QR codes generated for free will work forever and will not expire. Only dynamic QR codes, which are a premium feature, are tied to an active subscription.
                </p>
              </div>
              <div className="py-6">
                <h3 className="font-bold text-lg text-[#111418] dark:text-white">What formats can I download the QR code in?</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  You can download your QR codes in high-resolution PNG and SVG formats. This ensures they look great both on screens and in print.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800 px-6 sm:px-10 lg:px-20 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">© 2024 QR Gen. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors" href="#">
              Terms of Service
            </a>
            <a className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors" href="#">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>

      {/* Beautify Dialog */}
      {showDialog && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-6xl mx-auto bg-background-light dark:bg-background-dark rounded-xl shadow-2xl flex flex-col lg:flex-row overflow-hidden border border-gray-200 dark:border-gray-700 max-h-[90vh]">
            <div className="w-full lg:w-3/5 p-6 sm:p-8 space-y-6 overflow-y-auto">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-[#111418] dark:text-white">Beautify QR Code</h3>
                <button
                  onClick={() => setShowDialog(false)}
                  className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="space-y-4">
                <h4 className="text-base font-bold text-[#111418] dark:text-white">Logo</h4>
                <div className="flex items-center gap-2">
                  <label className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-base">upload</span>
                    Upload Logo
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                  </label>
                  <button
                    onClick={handleRemoveLogo}
                    className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                    Remove Logo
                  </button>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-base font-bold text-[#111418] dark:text-white">Colors & Shapes</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Dot Color</label>
                    <div className="relative">
                      <input
                        className="form-input w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 pl-10 h-10 text-sm"
                        type="text"
                        value={qrOptions.dotsOptions.color}
                        onChange={(e) => setQrOptions({
                          ...qrOptions,
                          dotsOptions: { ...qrOptions.dotsOptions, color: e.target.value }
                        })}
                      />
                      <input
                        type="color"
                        value={qrOptions.dotsOptions.color}
                        onChange={(e) => setQrOptions({
                          ...qrOptions,
                          dotsOptions: { ...qrOptions.dotsOptions, color: e.target.value }
                        })}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded border-0 cursor-pointer"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Background Color</label>
                    <div className="relative">
                      <input
                        className="form-input w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 pl-10 h-10 text-sm"
                        type="text"
                        value={qrOptions.backgroundOptions.color}
                        onChange={(e) => setQrOptions({
                          ...qrOptions,
                          backgroundOptions: { ...qrOptions.backgroundOptions, color: e.target.value }
                        })}
                      />
                      <input
                        type="color"
                        value={qrOptions.backgroundOptions.color}
                        onChange={(e) => setQrOptions({
                          ...qrOptions,
                          backgroundOptions: { ...qrOptions.backgroundOptions, color: e.target.value }
                        })}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded border-0 cursor-pointer"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Dot Shape</label>
                    <select
                      className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-10 text-sm"
                      value={qrOptions.dotsOptions.type}
                      onChange={(e) => setQrOptions({
                        ...qrOptions,
                        dotsOptions: { ...qrOptions.dotsOptions, type: e.target.value as DotType }
                      })}
                    >
                      <option value="square">Square</option>
                      <option value="rounded">Rounded</option>
                      <option value="dots">Dot</option>
                      <option value="classy">Classy</option>
                      <option value="classy-rounded">Classy Rounded</option>
                      <option value="extra-rounded">Extra Rounded</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Eye Frame Shape</label>
                    <select
                      className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-10 text-sm"
                      value={qrOptions.cornersSquareOptions.type}
                      onChange={(e) => setQrOptions({
                        ...qrOptions,
                        cornersSquareOptions: { ...qrOptions.cornersSquareOptions, type: e.target.value as CornerSquareType }
                      })}
                    >
                      <option value="square">Square</option>
                      <option value="rounded">Rounded</option>
                      <option value="extra-rounded">Extra Rounded</option>
                      <option value="dot">Dot</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Eye Ball Shape</label>
                    <select
                      className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-10 text-sm"
                      value={qrOptions.cornersDotOptions.type}
                      onChange={(e) => setQrOptions({
                        ...qrOptions,
                        cornersDotOptions: { ...qrOptions.cornersDotOptions, type: e.target.value as CornerDotType }
                      })}
                    >
                      <option value="square">Square</option>
                      <option value="rounded">Rounded</option>
                      <option value="dot">Dot</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-base font-bold text-[#111418] dark:text-white">Advanced</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Margin</label>
                    <select
                      className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-10 text-sm"
                      value={qrOptions.margin}
                      onChange={(e) => setQrOptions({ ...qrOptions, margin: Number(e.target.value) })}
                    >
                      <option value="0">None</option>
                      <option value="10">Small</option>
                      <option value="20">Medium</option>
                      <option value="40">Large</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Image Size</label>
                    <select
                      className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-10 text-sm"
                      value={qrOptions.imageOptions.imageSize}
                      onChange={(e) => setQrOptions({
                        ...qrOptions,
                        imageOptions: { ...qrOptions.imageOptions, imageSize: Number(e.target.value) }
                      })}
                    >
                      <option value="0.15">Small (15%)</option>
                      <option value="0.25">Medium (25%)</option>
                      <option value="0.35">Large (35%)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Image Margin</label>
                    <select
                      className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-10 text-sm"
                      value={qrOptions.imageOptions.margin}
                      onChange={(e) => setQrOptions({
                        ...qrOptions,
                        imageOptions: { ...qrOptions.imageOptions, margin: Number(e.target.value) }
                      })}
                    >
                      <option value="0">None (0px)</option>
                      <option value="5">Small (5px)</option>
                      <option value="10">Medium (10px)</option>
                      <option value="15">Large (15px)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">QR Code Size</label>
                    <select
                      className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-10 text-sm"
                      value={qrOptions.width}
                      onChange={(e) => {
                        const size = Number(e.target.value);
                        setQrOptions({ ...qrOptions, width: size, height: size });
                      }}
                    >
                      <option value="200">200x200</option>
                      <option value="300">300x300</option>
                      <option value="500">500x500</option>
                      <option value="1000">1000x1000</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Download Format</label>
                    <select
                      className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-10 text-sm"
                      value={downloadFormat}
                      onChange={(e) => setDownloadFormat(e.target.value as DownloadFormat)}
                    >
                      <option value="png">PNG</option>
                      <option value="svg">SVG</option>
                      <option value="jpeg">JPEG</option>
                      <option value="webp">WebP</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-2/5 p-6 sm:p-8 bg-gray-100 dark:bg-gray-900/50 flex flex-col justify-center items-center gap-6">
              <div className="w-full max-w-xs aspect-square bg-white dark:bg-gray-800 rounded-lg shadow-md flex items-center justify-center p-4">
                <div ref={previewRef} className="w-full h-full flex items-center justify-center" />
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
                <button
                  onClick={handlePreviewDownload}
                  className="flex items-center gap-2 hover:text-primary dark:hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">download</span>
                  Download Preview
                </button>
              </div>
              <div className="flex w-full justify-center gap-4 mt-auto pt-6">
                <button
                  onClick={() => setShowDialog(false)}
                  className="flex flex-1 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-12 px-5 bg-gray-200 dark:bg-gray-700 text-[#111418] dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  <span className="truncate">Cancel</span>
                </button>
                <button
                  onClick={handleApplyChanges}
                  className="flex flex-1 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
                >
                  <span className="truncate">Apply Changes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
