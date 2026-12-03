import React from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
    function ModalWindow({ model }) {
      const Icon=window.BaseIcon, WindowItem=window.BaseWindowItem;
      return <section className="window">
        <header className="window-header" data-window-drag="">
          <span className="window-grip" aria-hidden="true" />
          <h2 id="window-title">{model.title}</h2>
          <button type="button" className="icon-button" data-window-close="" aria-label="Fechar janela">
            <Icon name="close" />
          </button>
        </header>
        <div className="window-body">
          {model.description && <p className="window-description">{model.description}</p>}
          <ul className="window-list">{model.items.map(item => <WindowItem key={item.label} item={item} />)}</ul>
        </div>
      </section>;
    }

    let root;
    window.BaseWindows = {
      render(host, model) {
        root ??= createRoot(host);
        flushSync(() => root.render(<ModalWindow model={model} />));
      }
    };

const config=window.DotasConfig;
const shell=document.getElementById('roleShell');
const dialog=document.getElementById('app-dialog');
const windowHost=document.getElementById('window-host');
const theme=window.DotasTheme;
let trigger,currentWindow,drag;
const themeOptions=window.BaseThemeOptions || [{value:'light',label:'Claro',icon:'sun'},{value:'dark',label:'Escuro',icon:'moon'},{value:'system',label:'Automático',icon:'screen'}];
      function windowModel(name) {
        if (name === 'theme') {
          return { title: 'Aparência', items: themeOptions.map(item => ({
            ...item, action: 'theme-' + item.value, pressed: item.value === theme.getPreference()
          })) };
        }
        if (name === 'profiles') {
          return { title: 'Perfis de acesso', description: 'Perfis disponíveis no seletor da interface.',
            fullscreen: true, items: config.profiles.map(item => ({ label: item.title, icon: item.icon })) };
        }
        if (name === 'about') {
          return { title: 'Sobre o aplicativo', items: [{ label: config.name, detail: 'Versão ' + config.version, icon: 'screen' }] };
        }
        return { title: 'Configurações rápidas', items: [
          { label: 'Aparência', icon: 'sun', action: 'open-theme' },
          { label: 'Trocar perfil', icon: 'users', action: 'select-profile' }
        ] };
      }

      function openWindow(name, source) {
        const model = windowModel(name);
        currentWindow = name;
        if (source) trigger = source;
        dialog.classList.toggle('window-full', Boolean(model.fullscreen));
        window.BaseWindows.render(windowHost, model);
        dialog.dataset.windowRenderer = 'react';
        if (!dialog.open) dialog.showModal();
        windowHost.querySelector('[data-window-close]').focus();
      }

      shell.addEventListener('click', event => {
        const opener = event.target.closest('[data-open-window]');
        if (opener) openWindow(opener.dataset.openWindow, opener);
      });

      dialog.addEventListener('click', event => {
        if (event.target === dialog) {
          const bounds = dialog.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
          return;
        }
        if (event.target.closest('[data-window-close]')) {
          dialog.close();
          return;
        }

        const button = event.target.closest('[data-window-action]');
        if (!button) return;
        const action = button.dataset.windowAction;
        if (action === 'open-theme') {
          openWindow('theme');
        } else if (action === 'select-profile') {
          dialog.close();
          location.hash = window.DotasRoutes.href('AccessPage');
        } else if (currentWindow === 'theme') {
          const option = themeOptions.find(item => action === 'theme-' + item.value);
          if (!option) return;
          theme.set(option.value);
          for (const choice of windowHost.querySelectorAll('[aria-pressed]')) {
            choice.setAttribute('aria-pressed', String(choice === button));
          }
        }
      });

      dialog.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || !event.target.closest('[data-window-drag]') ||
            event.target.closest('button')) return;
        drag = { id: event.pointerId, top: event.clientY };
        dialog.setPointerCapture(event.pointerId);
        dialog.classList.add('window-dragging');
      });

      dialog.addEventListener('pointermove', event => {
        if (drag?.id !== event.pointerId) return;
        dialog.style.setProperty('--window-offset', Math.max(0, event.clientY - drag.top) + 'px');
      });

      function resetDrag() {
        drag = undefined;
        dialog.classList.remove('window-dragging');
        dialog.style.removeProperty('--window-offset');
      }

      dialog.addEventListener('pointerup', event => {
        if (drag?.id !== event.pointerId) return;
        const dismiss = event.clientY - drag.top > 65;
        resetDrag();
        if (dismiss) dialog.close();
      });
      dialog.addEventListener('pointercancel', resetDrag);
      dialog.addEventListener('lostpointercapture', resetDrag);
      dialog.addEventListener('close', () => {
        resetDrag();
        if (!dialog.open && trigger?.isConnected) trigger.focus();
      });


window.dispatchEvent(new Event('base-pages-ready'));
