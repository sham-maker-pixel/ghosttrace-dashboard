import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Figma" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-fpl-version": "ui3", "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="react-page">
        <div>
          <div className="x1dr59a3 xn9wirt x78zum5 xdt5ytf x13a6bvl">
            <div className={isMobile ? "x1j61x8r xo1l8bm x1j6dyjg x1d3mw78 x1pmkra8 x19egurn x16zxjeo x1n2onr6 x80663w xwukr4l xdd4er5 x1t8mvi6 x1iyjqo2 xs83m0k xdl72j9 x2lwn1j xh8yej3" : "xixxii4 x13vifvy xu96u03 x1ey2m1c x3m8u43 x1j61x8r xo1l8bm x1j6dyjg x1d3mw78 x1pmkra8 x19egurn x16zxjeo"}>
              <div className="xixxii4 x10a8y8t x78zum5 xdt5ytf xb3r6kr x47corl xho5uc7 x130ra9" aria-hidden="true">
                <div className="x1n2onr6 x78zum5 x2lah0s x6s0dn4 xsdox4t x4qgb6o xso031l x1q0q8m5 x1hxpj6c">
                  <span className="x78zum5 x6s0dn4 xodlrdn x9f619 xjvol9m xsdox4t xeuugli xrptzs0 xs1s249 x32b0ac xu3tg80">
                    <span className="x78zum5 x2lah0s">
                      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" data-fpl-icon-size="24L">
                        <path fill="var(--fpl-icon-color, var(--color-icon))" d="M15 4a3 3 0 0 1 1.656 5.5A3 3 0 0 1 15 15a2.98 2.98 0 0 1-2-.769V17a3 3 0 1 1-4.657-2.5 2.996 2.996 0 0 1 0-5A3 3 0 0 1 10 4zm-5 11a2 2 0 1 0 2 2v-2zm0-5a2 2 0 1 0 0 4h2v-4zm5 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-5-5a2 2 0 1 0 0 4h2V5zm3 4h2a2 2 0 1 0 0-4h-2z" />
                      </svg>
                    </span>
                    <span className="xeuugli xb3r6kr xlyipyv xuxw1ft xmaolms xrbesu5 x12cwyba x1l993ej x1ejgcx7 x1aos5ly">GhostTrace Dashboard</span>
                  </span>
                  <span className="x78zum5 x6s0dn4 xe11yki x10w6t97 x1n46w4q xmac82j xmkeg23 x1y0btm7 x844mss xur7f20">
                    <span className="x1lliihq xw4jnvo x1qx5ct2 x2lah0s x16rqkct xbvijs9" />
                    <span className="x1lliihq xw4jnvo x1qx5ct2 x2lah0s x16rqkct xbvijs9" />
                  </span>
                  <span className="x10l6tqk xthjnfi xuuh30 x78zum5 x6s0dn4 xodlrdn">
                    <span className="x1lliihq xw4jnvo x1qx5ct2 x2lah0s x16rqkct xbvijs9" />
                    <span className="x1lliihq x2lah0s x16rqkct xbvijs9 x1kky2od xlup9mm" />
                    <span className="x1lliihq x2lah0s x16rqkct xbvijs9 x1kky2od xlup9mm" />
                    <span className="x1lliihq xw4jnvo x1qx5ct2 x2lah0s x16rqkct xbvijs9" />
                  </span>
                  <span className="x10l6tqk xnunu0q x78zum5 x6s0dn4 xodlrdn">
                    <span className="x1lliihq xw4jnvo x1qx5ct2 x2lah0s x16rqkct xbvijs9" />
                    <span className="x1lliihq xw4jnvo x1qx5ct2 x2lah0s x16rqkct xbvijs9" />
                    <span className="x100vrsf x1fgtraw xur7f20 xbvijs9" />
                    <span className="x1fgtraw xur7f20 xbvijs9 x15yg21f" />
                  </span>
                </div>
                <div className="x78zum5 x1iyjqo2 x2lwn1j">
                  <div className="x1n2onr6 x78zum5 xdt5ytf xjvol9m x4qgb6o xs1s249 x32b0ac xu3tg80">
                    <div className="x10l6tqk x1j1a4kn x1xja2e8 xkf8r2f x1wkxgih xmkeg23 x1y0btm7 x844mss x4pepcl x4qgb6o">
                      <div className="xxljpkc x170jfvy xn1ywb6 xvnky2a x12oqio5 xbvijs9" />
                      <span className="x10l6tqk x1s1qryt xmlm38h x78zum5 xodlrdn">
                        <span className="xw4jnvo x1qx5ct2 x16rqkct xbvijs9" />
                        <span className="xw4jnvo x1qx5ct2 x16rqkct xbvijs9" />
                      </span>
                      <span className="x10l6tqk xnunu0q xmlm38h xw4jnvo x1qx5ct2 x16rqkct xbvijs9" />
                    </div>
                  </div>
                  <div className="x1iyjqo2 xho5uc7" />
                </div>
              </div>
              <div className="xixxii4 x13vifvy xu96u03 x1ey2m1c x3m8u43 x78zum5 x1l1ennw x6s0dn4 xyap2vj x5hsz1j x1u6grsq xn0cd8s x1x8ect5 x10e4vud x1t853zo x1hc1fzr x1a5igra" style={{ opacity: "1" }}>
                <div className="animated_sign_up--modalContainer--rjUHd request_permissions_app--marketingAuthModal--MCAYc animated_sign_up--modalWithoutAnimation--mcp5n" style={{ transform: "translateY(0px)", opacity: "1" }}>
                  <div style={{ display: "contents" }} translate="no">
                    <form className="xtnywg3 x26vrr x12zvrg2 x9f619 x78zum5 xdt5ytf x6s0dn4 xh8yej3 x1qsz79i xi3av73 xs6gde1 x1dbrfh6 x16ii26m x14ajobm x8x9d4c xack27t x1j61zf2 x2b8uid" id="request-permissions-app">
                      <div className="x1gan7if">
                        <h1 className="xtnywg3 x12zvrg2 x16xn7b0 xmaolms x1j61x8r xj7odvf xk50ysn xiaed6b xetkqiv x2b8uid x1fj9vlw x87ps6o x1ewwscv x14xvw61" tabIndex={-1}>Sign up or log in to view “GhostTrace Dashboard”</h1>
                      </div>
                      <button className="xsfujvd xuxw1ft xb3r6kr xlyipyv xtnywg3 x26vrr x12zvrg2 x9f619 x78zum5 xl56j7k x6s0dn4 xsdox4t x5tiur9 x1s7jvk7 x1o2sk6j x117nqv4 xur7f20 x784prv xvnaaxp x1tcwgz x12ijfkc xmaolms xjbqb8w xw31qnl xmkeg23 x1y0btm7 xmmp1mk x1j61zf2 xh8yej3" type="button" {...({ use: "hollow" } as any)}>
                        <span className="x1n2onr6 x1lliihq xosj86m x1cf7cre x1a6qonq xsx2dtt">
                          <span className="x78zum5 x6s0dn4 xl56j7k">
                            <span className="x1rg5ohu x1xp8n7a xmix8c7 x1wsuqlk fig-svg-autoscale" style={{ height: "18px", width: "18px" }} {...({ width: "18px", height: "18px" } as any)}>
                              <svg className="svg" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
                                <path fill="#4285f4" fillOpacity="1" fillRule="evenodd" stroke="none" d="M17.64 9.2q-.002-.956-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" />
                                <path fill="#34a853" fillOpacity="1" fillRule="evenodd" stroke="none" d="M9.003 18c2.43 0 4.467-.806 5.956-2.18l-2.909-2.26c-.806.54-1.836.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.96v2.332C2.44 15.983 5.485 18 9.003 18" />
                                <path fill="#fbbc05" fillOpacity="1" fillRule="evenodd" stroke="none" d="M3.964 10.712c-.18-.54-.282-1.117-.282-1.71 0-.593.102-1.17.282-1.71V4.96H.957C.347 6.175 0 7.55 0 9.002c0 1.452.348 2.827.957 4.042z" />
                                <path fill="#ea4335" fillOpacity="1" fillRule="evenodd" stroke="none" d="M9.003 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.464.891 11.428 0 9.002 0 5.485 0 2.44 2.017.96 4.958L3.967 7.29c.708-2.127 2.692-3.71 5.036-3.71" />
                              </svg>
                            </span>
                            <span className="xuxw1ft xb3r6kr xlyipyv xosj86m x1j61x8r x1cf7cre x1a6qonq xsx2dtt">Continue with Google</span>
                          </span>
                        </span>
                      </button>
                      <p className="x1lliihq xh8yej3 xnnlda6 xmaolms xif65rj x1j61x8r xc8nv1x x16bu0fj x1e5d4ba">or</p>
                      <div className="x1n2onr6 xdpxx8g x9dczf4 xh8yej3">
                        <label className="x10l6tqk x1lliihq xuzi1b7 xtvhhri x1j6dyjg xo1l8bm xjbqb8w xmaolms xgwajed x11vz743 x563n8i" htmlFor="email">Email</label>
                        <input className="xjyslct xmaolms x1lliihq xh8yej3 x9dczf4 x9f619 x1kxipp6 xosj86m xc8nv1x x1kogg8i x101yacv x1pga9m1 x17410jd xqhu3d4 xf3yja8 xc342km xng3xce x9r1u3d xm3xvbb x1gnnqk1 x178j727 xq8o014 x1rhcbux xxqzaim x1robv96" id="email" aria-describedby="email-error-text" aria-invalid="false" autoCapitalize="off" autoCorrect="off" name="email" autoComplete="username" type="email" spellCheck="false" defaultValue="" {...({ size: "1" } as any)} />
                      </div>
                      <div style={{ height: "24px" }} />
                      <button className="xsfujvd xuxw1ft xb3r6kr xlyipyv xtnywg3 x26vrr x12zvrg2 x9f619 x78zum5 xl56j7k x6s0dn4 xsdox4t x5tiur9 x1s7jvk7 xosj86m x1o2sk6j x117nqv4 xp8tau5 x1s1joiq xw31qnl xutnyw8 x784prv xvnaaxp x1tcwgz x12ijfkc xh8yej3 xro4s79 x9i6iqp x12w9bfk x9lcvmn xur7f20 xzblpg9 xlizx7z" type="submit">
                        <span className="x1n2onr6 x1lliihq xosj86m x1cf7cre x1a6qonq xsx2dtt xqfqaah x9i6iqp x12w9bfk x9lcvmn xpiiolv x182r86t x5xk557"><span className="svg-container x10l6tqk xwa60dl x9fibnd x1rg5ohu x3sa99s x47corl" {...({ width: "24px", height: "24px" } as any)}><svg className="svg x1jp61pw x19991ni x9i6iqp x12w9bfk x9lcvmn xg01cxk xla13h8 x1wycahm x156ifkf" xmlns="http://www.w3.org/2000/svg" width="22" height="21" viewBox="0 0 22 21"><path fill="#fff" fillRule="evenodd" d="M11.957 3.719 18.5 10.5l-6.543 6.781-.642-.62 5.515-5.715H4.5v-.892h12.33l-5.515-5.715z" clipRule="evenodd" /></svg></span>Continue with email</span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className={"fb-page-layout \x68idden fadeOut"} id="filebrowser-loading-page">
          <div aria-hidden="true">
            <div className="[z-index:6]" id="filebrowser-loading-progress-bar" />
            <div className="fb-flex-row">
              <div className="fb-sidebar" id="filebrowser-loading-sidebar">
                <div className="fb-sidebar-account-and-notifications">
                  <div className="fb-circle-24 fb-shrink-0" />
                  <div className="fb-rectangle-16 fb-width-120" />
                </div>
                <div className="fb-sidebar-searchbar">
                  <div className="fb-rectangle-32 fb-width-full" />
                </div>
                <div className="fb-sidebar-row">
                  <div className="fb-rectangle-16 fb-width-16 fb-shrink-0" />
                  <div className="fb-rectangle-16 fb-width-70" />
                </div>
                <div className="fb-divider" />
                <div className="fb-sidebar-row">
                  <div className="fb-circle-16" />
                  <div className="fb-rectangle-16 fb-width-115" />
                </div>
                <div className="fb-sidebar-row">
                  <div className="fb-rectangle-16 fb-width-16 fb-shrink-0" />
                  <div className="fb-rectangle-16 fb-width-70" />
                </div>
                <div className="fb-sidebar-row">
                  <div className="fb-rectangle-16 fb-width-16 fb-shrink-0" />
                  <div className="fb-rectangle-16 fb-width-100" />
                </div>
                <div className="fb-sidebar-row">
                  <div className="fb-rectangle-16 fb-width-60" />
                </div>
                <div className="fb-sidebar-row">
                  <div className="fb-rectangle-16 fb-width-16 fb-shrink-0" />
                  <div className="fb-rectangle-16 fb-width-100" />
                </div>
                <div className="fb-sidebar-row">
                  <div className="fb-rectangle-16 fb-width-16 fb-shrink-0" />
                  <div className="fb-rectangle-16 fb-width-80" />
                </div>
                <div className="fb-sidebar-row">
                  <div className="fb-rectangle-16 fb-width-16 fb-shrink-0" />
                  <div className="fb-rectangle-16 fb-width-120" />
                </div>
                <div className="fb-sidebar-row">
                  <div className="fb-rectangle-16 fb-width-16 fb-shrink-0" />
                  <div className="fb-rectangle-16 fb-width-105" />
                </div>
              </div>
              <div className="fb-page">
                <div className="fb-toolbar-48">
                  <div className="fb-rectangle-16 fb-width-120" />
                </div>
                <div className="fb-page-content-columns [overflow:hidden]"><div className="fb-page-content [overflow:hidden]"><div id="loading-content-pane"><div className="fb-fading-content"><div className="fb-tile-grid fb-tile-grid-top-padding justify-items-stretch"><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div><div className="fb-card [overflow:hidden]"><div className="fb-file-thumbnail [aspect-ratio:16/9]" /><div className="fb-file-card-footer"><div className="fb-rectangle-16 fb-width-16" /><div className="fb-file-card-footer-text-container"><div className="fb-rectangle-16 fb-width-120" /><div className="fb-rectangle-16 fb-width-88" /></div></div></div></div></div></div></div>

               

              
            </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function subscribeMobile(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}
