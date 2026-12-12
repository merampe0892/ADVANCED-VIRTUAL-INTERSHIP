import Image from "next/image"

export default function Modal() {
  return (
    <div className="w-full index-9999 ">
            <div className="relative max-w-100 bg-white rounded-lg shadow-[0_0_10px_rgba(0,0,0,0.2)]">
              <div className="pt-12 px-8 pb-6">
                <div className="text-center text-xl font-bold text-[#032b41] mb-6">Log in to Summarist</div>
    
                <button className="w-full h-10 rounded-xs text-base items-center min-w-45 relative flex bg-[#3a579d]! text-white! justify-center">
                  <figure className="bg-transparent flex items-center justify-center w-9 h-9 rounded-sm absolute left-0.5">
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 448 512"
                      height="1em"
                      width="1em"
                      xmlns="http://w3.org"
                    >
                      <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"></path>
                    </svg>
                  </figure>
                  <div>Login as a Guest</div>
                </button>
    
                <div className="flex items-center my-4 before:content-[''] before:block before:grow before:h-px before:bg-[#bac8ce] after:content-[''] after:block after:grow after:h-px after:bg-[#bac8ce]">
                  <span className="mx-6 text-[18px] text-[#394547] font-medium">or</span>
                </div>
    
                <button type="button" className="relative flex bg-[#4285f4]! text-white justify-center w-full h-10 rounded-sm text-base items-center min-w-45">
                  <figure className="flex items-center justify-center w-9 h-9 rounded-sm bg-white absolute left-0.5">
                    <Image
                      alt="google"
                      src="/google.webp" 
                      width="100"
                      height="100"
                      decoding="async"
                      data-nimg="1"
                      loading="lazy"
                    />
                  </figure>
                  <div>Login with Google</div>
                </button>
    
                <div className="flex items-center my-4 before:content-[''] before:block before:grow before:h-px before:bg-[#bac8ce] after:content-[''] after:block after:grow after:h-px after:bg-[#bac8ce]">
                  <span className="mx-6 text-[18px] text-[#394547] font-medium">or</span>
                </div>
    
                <form className="flex flex-col gap-4">
                  <input
                    className="h-10 border-2 border-[#bac8ce] border rounded-sm text-[#394547] px-3"
                    type="email"
                    placeholder="Email Address"
                    required
                  />
                  <input
                    className="h-10 border-2 border-[#bac8ce] border rounded-sm text-[#394547] px-3"
                    type="password"
                    placeholder="Password"
                    required
                  />
                  <button className="items-center justify-center !bg-[#2bd97c] text-[#032b41] w-full h-10 rounded text-base transition-colors duration-200 min-w-45 
                    hover:enabled:bg-[#20ba68] active:translate-y-px" type="submit">
                    <span>Login</span>
                  </button>
                </form>
              </div>
    
              <div className="text-center text-[#116be9] font-light text-sm w-fit mx-auto mb-4 cursor-pointer">Forgot your password?</div>
              <button type="button" className="h-10 text-center bg-[#f1f6f4] text-[#116be9] w-full rounded-b font-light text-base">
                Don&apos;t have an account?
              </button>
    
              <div className="absolute top-3 right-3 flex cursor-pointer transition-opacity duration-200 hover:opacity-70">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="0"
                  viewBox="0 0 24 24"
                  height="28px"
                  width="28px"
                  xmlns="http://w3.org"
                >
                  <path
                    d="M6.2253 4.81108C5.83477 4.42056 5.20161 4.42056 4.81108 4.81108C4.42056 5.20161 4.42056 5.83477 4.81108 6.2253L10.5858 12L4.81114 17.7747C4.42062 18.1652 4.42062 18.7984 4.81114 19.1889C5.20167 19.5794 5.83483 19.5794 6.22535 19.1889L12 13.4142L17.7747 19.1889C18.1652 19.5794 18.7984 19.5794 19.1889 19.1889C19.5794 18.7984 19.5794 18.1652 19.1889 17.7747L13.4142 12L19.189 6.2253C19.5795 5.83477 19.5795 5.20161 19.189 4.81108C18.7985 4.42056 18.1653 4.42056 17.7748 4.81108L12 10.5858L6.2253 4.81108Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
  )
}